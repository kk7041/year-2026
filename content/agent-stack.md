手在边缘，账本不在边缘。

| | |
| --- | --- |
| 仓 | `aicodewith-team/aicodewith-agent` |
| 语言 | TypeScript |
| 运行时 | Cloudflare Worker + Durable Object |
| 沙箱 | Cloudflare Container |
| 会话文件 | 独立 R2 桶，不和公开素材混 |
| 日志 | SLS `aicodewith_agent` |
| 现网 | `agent.aicodewith.ai` |
| 发版 | `scripts/deploy-api.sh`，不要 wrangler |
| 2026 commit | 92 |
| 2026 PR | 54 |

产品 Cloudflare 账号 `tiny-meadow`。不要用个人 `tbug.cc` 的 token 发这个 Worker。
