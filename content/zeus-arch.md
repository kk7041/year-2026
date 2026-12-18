三种入口，两套循环，两份真源。人从哪进来，走哪一层。回不回得去飞书，是产品口径。

![zeus 三种入口两套循环](figures/zeus-arch.svg)

飞书和 CLI 共用 Pi 内核。网页走官方 `agent-loop`。对话都进 `zeus_sessions`。教训只进 `zeus_memory`。禁止第二份 `createAgentSession`、第二份 prompt / d1-memory / proxy-retry。运行时不要读 `/app/agent`。

入口。

飞书：Dokploy 项目 `tbug_zeus`。`src/feishu-receive.ts` 吃长连接事件。普通群要 @，话题群 `AWC_问题` 不 @ 也回。私聊全收。去重 2000 条 message id。白名单每次消息重读文件和环境变量，改名单不用重启。未授权的人收到自己的身份标识，须是本应用的 open_id。对话走飞书长连接，不走公网 Webhook。

终端：entrypoint 闲置，SSH 进 `agnet` 再跑 `zeus`。宿主机没有这命令。

网页：同一只飞书容器里的 Harness，浏览器打开 `harness.tbug.cc`。能看见飞书那场，不能把网页那场写回去。

进程怎么起来。

`src/bot.ts` 先装配置快照，再优雅关机，再调度器，再探活口，最后飞书长连接。探活口不接对话，是故意的。副本必须 = 1。长连接是集群模式。两份进程抢同一条飞书连接，群里会重复回。人会以为 bot 疯了，其实是副本数错了。

内核。

`src/kernel/session.ts` 是飞书和 CLI 共用的那一份。`createZeusRuntimeSession` 调 Pi 建会话。系统提示走 `buildZeusSystemPrompt(surface)`，附录按飞书 / CLI / 网页换。工具白名单故意很小：`read` / `bash` / `edit` / `write` / `grep` / `find` / `ls`，外加 MCP 和 `sls_query`。和 `kk7041/Havliand_Agent` 同一批名字。工具表做大，人会把管家当成万能壳。

MCP 加载失败不能挡住建会话。缺 token 时 HTTP 传输会抛，会话仍要立起来。排障 SLS 是内核工具 `sls_query`，直打美西 GetLogs，不要绑阿里云官方 MCP。中转失败飞书 / CLI 走内核 `proxy-retry`。网页用 DSH 自己的重试，不要混。身份和闸门写在内核 prompt。改模板附录不会进会话。

HMR 只覆盖 `dsh/`。改 `src/kernel` 必须 `npm run build` 或发版，而且只影响飞书和 CLI。网页循环是 npm 里的官方 `agent-loop`，插件热更新换不了它。人改完内核，刷新网页看不见，不是热更新坏了，是那一层根本不走内核。

网页壳。

只留品牌、侧栏工作区、飞书导入、会话 worktree、Postgres 归档。不要换掉官方循环。新对话从 `origin/main` 开 git worktree。飞书 / 排障 / 非 git 不建。一场网页对话一份工作树，合回去才算做完。这和 Havliand 的 JSONL fork 不是同一件事。

侧栏拆成独立 bundle：加仓、WIP、changelog、画布、渠道健康、在打的用户、用量、运营脉搏、Mac SSH 卡。Mac 经 `mac-ssh.tbug.cc`，没有远程桌面。不要给管家再做一份客服后台。

配置和发版。

运行时永远 `~/.zeus/agent`。`/app/agent` 只是镜像模板。发版会换镜像，不会换这份配置。把配置烤进镜像，下一发就丢白名单。人会看见 bot 丢 mcp、丢白名单，以为被攻击，其实是发版方式错了。

镜像是 Node 24，DSH 钉版本，不装 Rust。业务仓启动时 git clone/pull，不 COPY 进镜像。改完 zeus 自己的仓：commit + push main，再跑发版脚本。脚本会先把当前 mcp / settings / schedules / 白名单写到已有卷上再调 Dokploy。不要只在面板上点重新部署，可写层在新进程起来之前就没了。合 main 不等于现网已发。页面上了、cron 没跑、Worker 没发、zeus 没 deploy，是四种不同的「没上」。
