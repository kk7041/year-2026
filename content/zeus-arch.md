三种入口，一份仓库。人从哪进来，走哪一层。回不回得去飞书，是产品口径。

```
飞书私聊 / 群 / 话题帖          终端 `zeus`              浏览器 harness.tbug.cc
        │                            │                            │
        ▼                            ▼                            ▼
 src/feishu-receive.ts          Pi CLI                     DSH agent-loop
        │                            │                            │
        ▼                            ▼                            ▼
 src/kernel/session.ts          src/kernel/session.ts      官方工具 + llm-retry
        │                            │                            │
        └────────── Pi session.prompt ──────────┘                 │
                        │                                         │
                        ▼                                         ▼
              ~/.zeus/sessions/*.jsonl                   ~/.dsh/sessions/*.jsonl.zstd
                        │                                         │
                        └──────── Postgres zeus_sessions ─────────┘
                                          │
                                          ▼
                              D1 zeus_memory（记忆真源）
```

飞书和 CLI 共用 Pi 内核。网页走官方 `agent-loop`。对话都进 `zeus_sessions`。教训只进 `zeus_memory`。禁止第二份 `createAgentSession`、第二份 prompt / d1-memory / proxy-retry。运行时不要读 `/app/agent`。

三层拆开，是因为入口会撒谎。

飞书适配器只处理群、话题、@、abort。内核不该知道会话是从哪张群来的。内核给飞书和 CLI 共用：工具、记忆、重试、身份闸门只该有一份。网页壳只负责「人怎么看见」：品牌、侧栏、worktree。不要换掉官方循环。换掉它，网页就不再是 Harness。

HMR 只覆盖 `dsh/`。改 `src/kernel` 必须 `npm run build` 或发版，而且只影响飞书和 CLI。网页循环是 npm 里的官方 `agent-loop`，插件热更新换不了它。人改完内核，刷新网页看不见，不是热更新坏了，是那一层根本不走内核。

`src/bot.ts` 先装配置快照，再优雅关机，再调度器，再探活口，最后飞书长连接。探活口不接对话，是故意的。对话走飞书长连接，不走公网 Webhook。副本必须 = 1。长连接是集群模式。两份进程抢同一条飞书连接，群里会重复回。人会以为 bot 疯了，其实是副本数错了。

CLI 模式：entrypoint 闲置，SSH 进去再跑 `zeus`。飞书 bot 在 `tbug_zeus`。CLI 在另一只容器。宿主机没有 `zeus` 命令。

镜像是 Node 24，DSH 钉版本，不装 Rust。业务仓启动时 git clone/pull，不 COPY 进镜像。`/app/agent` 只是模板。运行时永远 `~/.zeus/agent`。

人在群里说话，要的是原帖下面那条回复，不是另开一条群消息。

同一 chat 排队，另一条聊天不排。同一会话只跑最新一条。再发消息 abort 当前 turn。整句「停」只停不跑模型。话题群每个话题独立 JSONL、独立 abort 队列。普通群仍要 @。

未授权的人会收到自己的身份标识。白名单是文件和变量合并。标识按应用隔离，别的飞书应用抄来的无效。思考中和等待中是状态气泡，答案是另一类气泡。人要看见「还在跑」，不要把思考当答案钉死。

`src/kernel/session.ts` 调 Pi 建会话。飞书和 CLI 共用这一份。网页不走这里。工具白名单故意很小：`read` / `bash` / `edit` / `write` / `grep` / `find` / `ls`，外加 MCP 和 `sls_query`。和 `kk7041/Havliand_Agent` 同一批名字。工具表做大，人会把管家当成万能壳。

MCP 加载失败不能挡住建会话。排障 SLS 是内核工具，直打美西 GetLogs，不要绑阿里云官方 MCP。生产库点查走运营 MCP，只读。写生产走客服后台 JSON + diff。中转失败飞书 / CLI 走内核重试。网页用 DSH 自己的重试，不要混。身份和闸门写在内核 prompt。改模板附录不会进会话。

coding-gates、TDD、资金路径审查、合 main ≠ 现网已发，都写在这里。一年最值钱的是这些规则，不是模型名单。

记忆真源是个人 Cloudflare D1 `zeus_memory`。凭据是个人账号那套，不要用生产那把。产品 Worker 和管家差点共用一把钥匙。混用会把记忆脚本拒掉，也会把私人入口写进产品 zone。

本地记忆目录只是工作副本：短索引、topics 正文、近期教训。飞书回合开始和结束才同步。没人在跑且本地不脏才 pull，计数归零才 push。网页不走这份 wrap。网页记忆段只放短索引和近期教训。人打开网页，不该把整本 topics 塞进上下文。

对话不进记忆。对话真源是 Postgres `zeus_sessions`。本地 jsonl 是热缓存。十一月发版用空模板盖过一次记忆，就是因为真源还在 git 里。entrypoint 从此跳过记忆目录。迁到 D1 之后，发版不再擦教训。

四类对话收进同一份库，免得飞书和网页各说各话。网页热缓存在 Harness 自己的目录。启动后定期从 Postgres 增量导入飞书对话到侧栏。人在网页里能看见飞书那场，但不能把网页那场回进飞书。写入前去掉会让库拒整批的空字符。Harness 里「你的 PG」是 `zeus_sessions`。它不是生产账本。账本是 `claude_code`。

配置、记忆、对话、代码不该和镜像绑死。发版换的是镜像里的代码，不是人的教训。记忆卷、会话卷、Harness 卷、skill 配置、工作区都挂在外面。要重建镜像才生效的是源码、Dockerfile、entrypoint、插件新增的依赖。不用发版的是网页 overlay、卷上的 mcp / settings / schedules / 白名单。记忆走 D1。

网页壳只留品牌、侧栏工作区、飞书导入、会话 worktree、Postgres 归档。不要换掉官方循环。新对话从 `origin/main` 开 git worktree。飞书 / 排障 / 非 git 不建。一场网页对话一份工作树，合回去才算做完。这和 Havliand 的 JSONL fork 不是同一件事。

侧栏拆成独立 bundle：加仓、WIP、changelog、画布、渠道健康、在打的用户、用量、运营脉搏、Mac SSH 卡。Mac 经 `mac-ssh.tbug.cc`，没有远程桌面。不要给管家再做一份客服后台。

飞书和 CLI 读自己的模型环境变量。网页用 profile 里的目录。不要在代理上写路由级思考档位，否则轻量模型会拒。思考档位只写在模型自己的名单里。

改完 zeus 自己的仓：commit + push main，再跑发版脚本。脚本会先把当前 mcp / settings / schedules / 白名单写到已有卷上再调 Dokploy。不要只在面板上点重新部署，可写层在新进程起来之前就没了。合 main 不等于现网已发。页面上了、cron 没跑、Worker 没发、zeus 没 deploy，是四种不同的「没上」。
