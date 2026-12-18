手在边缘，账本不在边缘。Key 过手，不落地。目录决定能出什么。R2 决定图从哪条路上来。

| | |
| --- | --- |
| 仓 | `aicodewith-team/aicodewith-image-mcp` |
| 语言 | TypeScript |
| 运行时 | Cloudflare Worker，无状态 |
| 现网 | `https://mcp.aicodewith.ai/mcp` |
| 上游 | `https://api.aicodewith.ai`，Bearer 原样转 |
| 参数 | BeatAPI，读目录。未知键拒绝并回话术 |
| 参考图 | `reference_images`；首尾帧 `images`。同发报错 |
| 上传 | R2 `mcp_upload/`，不要 `user_upload/` / `api_upload/` |
| 日志 | SLS `aicodewith_agent`，过滤 `agent_kind: mcp` |
| Key | `source=mcp`，OAuth 在网站完成，不占五把上限 |
| 时长 | 按模型。seedance-2.5=30，happywan=50 |
| 2026 commit | 23 |
| 2026 PR | 13 |

无状态是故意的。边缘不记会话，也不记 Key。钱在网关，文件在 R2，名单在 `ai_models`。这只手只负责把协议讲清楚。

不要接到社媒那个 Worker。合 main 不等于 Worker 已发。
