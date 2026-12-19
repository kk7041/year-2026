这张技术清单不是用来撑门面的名片，而是记下 Zeus 为什么会被拆成今天这副模样。飞书需要稳定的长连接，网页需要原生的官方对话循环，长期记忆不能再跟着 git 仓库一起发版，聊天流水不能混进教训库，模型通道不能按消息乱切，连 Mac 也不能再指望早就断掉的局域网——于是入口、内核、路由和两份数据真源，被顺理成章地拆成了彼此清晰的积木。

| 维度 | 实际落点与设计口径 |
| --- | --- |
| 代码仓库 | `kk7041/aicodewith-zeus`（TypeScript / JavaScript） |
| 飞书入口 | `src/feishu-receive.ts`，WebSocket 长连接，部署在 Dokploy 项目 `tbug_zeus` |
| 飞书对话机制 | `LatestTurnQueue` 只跑最新一条、状态与答案分气泡、PR 与「需要你看」卡片 |
| 飞书 / 终端引擎 | `@earendil-works/pi-coding-agent`（统一由 `src/kernel/session.ts` 管理） |
| 网页工作台引擎 | DeepSeek Harness 官方 `agent-loop`，访问入口 `harness.tbug.cc` |
| 网页免密转发 | `dsh/dsh-web-proxy.js`，仅在首页返回 401 时自动补 launch token |
| 模型环境路由 | `src/kernel/model-route.ts`，默认 `zeus-proxy`，网页聊框只覆盖 model id |
| 中转重试策略 | 飞书与终端 `proxy-retry` 无限重试；网页 `llm-retry` 默认最多 5 次 |
| 外部工具加载 | 四个 MCP 服务默认延迟加载（deferred）；网页端不读这份 `mcp.json` |
| 内核工具白名单 | `read`、`bash`、`edit`、`write`、`grep`、`find`、`ls` + `tool_search` + MCP + `sls_query` |
| 长期记忆真源 | Cloudflare D1 数据库 `zeus_memory`（短索引 / 专题正文 / 进化教训三层） |
| 对话历史真源 | Postgres 数据库 `zeus_sessions`，按 `feishu`、`cron`、`web`、`harness` 区分来源 |
| 标准发版链路 | `bin/zeus-release.py` 先给活配置做快照再触发 Dokploy，严禁拷贝 `memory/` |
| 远程 Mac 接入 | 经加密隧道 `mac-ssh.tbug.cc` 连接 |
| 2026 活跃度 | 293 次 commit，56 个 PR |

往前追溯，Zeus 有两位前身：停留在终端命令行阶段的 `kk7041/Havliand_Agent`，以及把同一套内核接进 Telegram 的 `kk7041/zeus_crypto`。重构后留下的核心经验很简单：内核可以共用，但 Telegram 和飞书的通道适配器绝不该揉在一起。

日常排查时只要守住几条分界线就不会迷路：记忆绝不进 git，对话流水绝不进 D1，Harness 网页里看到的「你的 PG」指的是对话库 `zeus_sessions` 而不是生产业务账本。架构、转发路由、网页壳、对话处理、进化文档和运行时各自有专门的展开页，排查具体问题时顺着对应页面查，比单看这张总表清楚得多。
