真正跑起来的东西，不只是 GitHub 仓。

控制台在洛杉矶的 Dokploy，不是 Vercel。请求进 Rust 网关。会话和 MCP 在 Cloudflare Worker。文件在 R2，公开域 `assets.aicodewith.ai`。排障看阿里云 SLS 美西，三份 LogStore 不要混查。

账本是生产 Postgres `claude_code`，和 Redis 同机。测库、CMS、zeus 对话库、D1 记忆、Agent 的 Durable Object，都不是这一份。Harness 里「你的 PG」是对话，不是生产账本。

tiny-meadow 那套 Cloudflare 管产品 Worker 和 R2。`tbug.cc` 是另一套个人账号：记忆、运营点查、Harness、企微、Mac SSH。不要拿产品 token 碰个人 zone。

机器通了先看主机名。生产 Swarm、staging Dokploy、阿姆斯特丹 VPS、Mac、Mini、Spark。入口是隧道、Access、Traefik。

这一栏写职责和数据流。不写账号、钥匙、内网地址。
