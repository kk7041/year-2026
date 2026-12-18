手在边缘，账本不在边缘。Worker 记住一场对话，钱仍打网关。Durable Object 是手，不是第二份 Postgres。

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
| 账号 | 产品 Cloudflare `tiny-meadow` |
| 2026 commit | 92 |
| 2026 PR | 54 |

为什么这些行要在。运行时放 Worker，是因为控制台扛不住会话和文件系统。会话文件另桶，是因为分享一场对话时附件不该从用户图库漏出去。发版脚本而不是 wrangler，是因为不能默默带 Durable Object migration。账号拆开，是因为个人 token 会把私人入口写进产品 zone。

协议永远向上兼容网关。`<<studio_refs>>` 是 Worker 强制注入参考图的块，不是给模型看的装饰。永远都是 agent。
