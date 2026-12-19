手在边缘，账本在网关。Agent Chat 的对话界面在 `dashboard`（资金与确认弹窗走 `DialogShell`），会话记忆与工具执行在 Cloudflare 边缘节点。

| 项 | 说明 |
| --- | --- |
| 仓 | `aicodewith-team/aicodewith-agent`（私有） |
| 定位 | Agent Chat 对话产品后端与执行运行时 |
| 语言 | TypeScript |
| 运行时 | Cloudflare Worker + Durable Object |
| 沙箱 | Cloudflare Container |
| 会话文件 | 独立 R2 桶，与公开素材 `assets.aicodewith.ai` 隔离 |
| 日志 | SLS 项目 `aicodewith_agent`（SLS 名字带下划线，仓库名是 `aicodewith-agent` 带连字符，别搜错） |
| 现网 | `agent.aicodewith.ai` |
| 发版 | `scripts/deploy-api.sh`（不用 `wrangler`） |
| 账号 | 产品 Cloudflare `tiny-meadow` |
| 2026 commit | 92 |
| 2026 PR | 54 |

### 为什么这么选

- **运行时放在 Worker**：控制台扛不住长会话、流式工具循环和容器文件系统，拆到 Worker 才能让对话真正长出「手」。
- **会话文件单独分桶**：用户分享一场对话时，会话附件不能和公开图库混在同一个桶里，避免从公开域意外漏出。
- **用脚本发版而不是裸跑 wrangler**：直接用 `wrangler` 容易在不知情时带出 Durable Object migration；需要新 DO 时再显式开启。
- **账号与域名隔离**：全部走产品账号 `tiny-meadow`，避免个人 token 把私人入口写进产品 zone。

协议永远向上兼容网关。`<<studio_refs>>` 是 Worker 剥块并强制注入参考图的协议块，不是给模型看的装饰。永远都是 agent 去向上兼容网关，而不是让网关为了迁就 Agent 改接口行为。