飞书不是把每条消息丢进模型。同一会话只跑最新一条。答案必须回原帖下面。

![飞书一轮：latest-wins](figures/zeus-turns.svg)

`src/feishu-receive.ts` 是第一道闸。

忽略机器人自己的消息。同一 `message_id` 见过就丢，集合上限 2000。只收 text / post / image。普通群没有 @、也没有图，直接返回。话题群例外：`AWC_问题` 不 @ 也回。白名单每次消息重读，文件和环境变量合并。未授权的人收到自己的身份标识，须是本应用的 open_id，别的飞书应用抄来的无效。关机后不再接新活。

图片下载放在 chat gate 外面。下载不能堵住另一场会话的打开。gate 只罩解析话题、打开会话、绑别名、submit。

`src/feishu-chat-gate.ts` 管同一 chat。

飞书 `im.message.receive_v1` 立刻返回，处理在后台跑。两条消息都可能在 `sessions.set` 之前看见空 map，各自建一套 AgentSession 和回合队列，对着同一份 jsonl。gate 按 chatId 串起来。已经持有这把锁的调用者重入，不自己等自己。另一条聊天不排。两个话题一旦都打开，可以并跑。

`src/feishu-thread.ts` 决定回哪。

人在群里要的是原帖下面那条回复，不是另开一条群消息。过程状态和最终答案都走 `reply + reply_in_thread`。话题群每个话题独立 JSONL、独立 abort 队列。别名（后来才学到的 thread_id、旧的根消息 id）必须指回已有那一行，不能再开第二条队列。

`src/feishu-interrupt.ts` 是 latest-wins。

`LatestTurnQueue`：新消息 abort 当前 turn，丢掉还没开始的旧任务。下一句要等 `onAbort` 结束。飞书的 onAbort 在 `session.abort()` 之后才补 tool result。若下一句先写入用户消息，这个补写会看见叶子已经不是那次 tool call，于是跳过，下一轮请求就带着没有 result 的 call。整句「停 / 取消 / abort」只停，不跑模型。带新需求的「停一下去看生产」当普通消息。

`src/feishu-session.ts` 把闸、队列、内核缝上。

`getOrCreateSession` 仍走 chat gate。命中已有 map 或索引行就复用。`createZeusSession` 来自 `src/kernel/session.ts`。回合跑起来之后，`jsonl-sync.ts` 做 trailing sync：默认 5 秒把热缓存推进 Postgres。回合结束和关机再 flush。进程中途被杀，jsonl 会领先库；下一句 `syncJsonl` 会补上。SIGKILL 仍可能丢掉最后几秒。

`src/kernel/session.ts` 的 `session.prompt` 包一层 `withZeusMemory`。飞书和 CLI 每一枪都过 D1 锁。网页不走这里。

`src/feishu-turn.ts` 把流拆成两类气泡。

思考中、等待首包、读 skill、写文件、跑终端、查 SLS，都是 `status`。答案是另一类 `answer`。人要看见「还在跑」，不要把思考当答案钉死。首包超过 8 秒发等待状态。工具失败把原始报错原样发到飞书，不要改写成「失败了」。最终答复只写结论和下一步，不要复述工具输出。

`src/session-store.ts` 是对话真源的门。

kind 只有 `feishu | cron | web | harness`。真源是 Postgres `zeus_sessions`，表 `sessions` + `session_events`。本地 jsonl 和 sqlite 索引只是热缓存。网页热缓存在 Harness 自己的目录。启动后定期从 Postgres 增量导入飞书对话到侧栏。写入前去掉会让库拒整批的空字符。Harness 里「你的 PG」是这份库，不是生产账本 `claude_code`。

人以为每条群消息都会进模型。latest-wins 会丢掉还没开始的旧句。人以为「停一下去看生产」会停。整句才算停。人以为网页那场能回飞书。回不回得去，是产品口径。
