飞书不是把每条消息丢进模型。同一会话只跑最新一条。答案必须回原帖下面。过程是状态气泡。GitHub PR 和「需要你看」是卡片，不是普通气泡。

![飞书一轮：latest-wins](figures/zeus-turns.svg)

## 接到消息

### `src/feishu-receive.ts`

长连接事件立刻返回，处理在后台跑。3 秒内必须回去，否则飞书超时重推。忽略机器人自己的消息。同一 `message_id` 见过就丢，集合上限 2000，重启会再处理同一条。只收 text / post / image。普通群没有 @、也没有图，直接返回。话题群例外：`AWC_问题` 不 @ 也回。mention 看 `mentions.length`，不是看正文 `@`。`@_user_1` 会从正文剥掉。白名单每次消息重读。未授权的人收到自己的身份标识，须是本应用的 open_id。关机后不再接新活。

图片下载放在 chat gate 外面。下载不能堵住另一场会话的打开。gate 只罩解析话题、打开会话、绑别名、submit。表情反应必须注册空处理，不注册 SDK 会报警。

### `src/feishu-chat-gate.ts`

同一 `chatId` 一次只开一个会话。两条消息都可能在 `sessions.set` 之前看见空 map，各自建一套队列，对着同一份 jsonl。已经持有这把锁的调用者重入，不自己等自己。另一条聊天不排。两个话题一旦都打开，可以并跑。

### `src/feishu-thread.ts`

人在群里要的是原帖下面那条回复，不是另开一条群消息。过程状态和最终答案都走 `reply + reply_in_thread`。只有话题群按帖子切会话。其它群即使带 `thread_id` 也不切。会话键优先 `thread_id`。回帖锚点可以是当前消息，不当 session key。别名必须指回已有那一行。旧 `om_` 行和新话题行同时命中，留更早那行。

## 同一会话只跑最新一条

### `src/feishu-interrupt.ts`

`LatestTurnQueue`：新消息 abort 当前 turn，丢掉还没开始的旧任务。下一句要等 `onAbort` 结束。飞书的 onAbort 在 `session.abort()` 之后才补 tool result。若下一句先写入用户消息，这个补写会看见叶子已经不是那次 tool call，于是跳过，下一轮请求就带着没有 result 的 call。

整句「停 / 取消 / abort」只停，不跑模型。带新需求的「停一下去看生产」当普通消息。空闲停句不提示。打断之后的停句回「已停。下一条直接说要做什么。」

### `src/feishu-session.ts`

`getOrCreateSession` 仍走 chat gate。命中已有 map 或索引行就复用。`createZeusSession` 来自内核。回合中 `jsonl-sync.ts` 默认 5 秒把热缓存推进 Postgres。回合结束和关机再 flush。进程中途被杀，jsonl 会领先库；下一句 `syncJsonl` 会补上。SIGKILL 仍可能丢掉最后几秒。`session.prompt` 包一层 D1 锁。网页不走这里。

## 气泡和卡片

### `src/feishu-turn.ts`

思考中、等待首包、读 skill、写文件、跑终端、查 SLS，都是 `status`。答案是另一类 `answer`。思考全文不进飞书，只第一段发一条状态。成功的工具结束不发。失败把原始报错原样转发，不要改写成「失败了」。首包超过 8 秒发等待状态。过程一条最多改 20 次，再新开。最终答复只写结论和下一步，不要复述工具输出。

### `src/feishu-output.ts`

用户消息贴思考表情，结束摘掉。过程原地追加，失败不挡最终答案。答案另发。空输出发 `(no reply)`。卡片失败回落纯文本。单独一行 http(s) 包进反引号，避免飞书展开预览。

### `src/pr-card.ts`

按空行切块。GitHub PR 链接变蓝卡：项目、环境、分支、作者、上海时间、提交、Deployment。按钮「查看 PR」「打开站点」。飞书待办或 `*.vercel.app` 变橙色「需要你看」。markdown 表变蓝表卡。普通 API、文档、网关地址保持纯文本。同块里 PR 压过表和预览。人以为任意 URL 都会变卡。只有待办和预览站。

## 对话真源

### `src/session-store.ts`

kind 只有 `feishu | cron | web | harness`。真源是 Postgres `zeus_sessions`，表 `sessions` + `session_events`。本地 jsonl 和 sqlite 索引只是热缓存。网页热缓存在 Harness 自己的目录，zstd。写入前去掉会让库拒整批的空字符。坏行占号，后面行号不动。Harness 里「你的 PG」是这份库，不是生产账本 `claude_code`。

人以为每条群消息都会进模型。latest-wins 会丢掉还没开始的旧句。人以为网页那场能回飞书。回不回得去，是产品口径。
