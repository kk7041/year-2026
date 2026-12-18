2026 年真正跑起来的东西，不只是 GitHub 仓。控制台在 Dokploy，请求进 Rust 网关，会话和 MCP 在 Cloudflare Worker，文件在 R2，排障看阿里云 SLS。

这一栏写职责和数据流。不写账号 ID、token、内网 IP。

## 怎么分

| 层 | 放哪 | 干什么 |
| --- | --- | --- |
| 控制台 / 公开页 | Dokploy（洛杉矶），不是 Vercel | 账户、密钥、定价、Studio、运营 JSON |
| API | Rust 网关 + `claude_code` + Redis | 渠道路由、限流、计费、流式转发 |
| 库 | 生产 PG / 测库 / CMS / D1 / `zeus_sessions` / DO | 账本、文档、记忆、对话、Agent 历史，不要混 |
| Agent / MCP | Cloudflare Worker + Durable Object | 会话、工具、沙箱、生图/社媒/运营点查 |
| 文件 | R2，公开域 `assets.aicodewith.ai` | 用户上传、MCP 上传、第三方预签名、Agent 文件 |
| 日志 | 阿里云 SLS 美西 | Worker、网关、dashboard 容器 stdout 三份 LogStore，不要混查 |
| 个人管家 | 飞书 bot 同容器 + D1 + Postgres | 记忆在 D1，对话在 Postgres，网页是 DeepSeek Harness |
| 机器 | 生产 Swarm、staging Dokploy、阿姆斯特丹 VPS、Mac、Mini、Spark | SSH 通了先看主机名 |
| 入口 | Cloudflare 隧道 + Access + Traefik | `tbug.cc` 子域合同，不要混产品域 |

tiny-meadow 那套 Cloudflare 管产品 Worker / R2。`tbug.cc` 是另一套个人账号：D1 记忆、运营 MCP、Harness、企微隧道、Mac SSH。不要拿产品 token 碰个人 zone。
