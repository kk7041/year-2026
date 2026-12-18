另一只手，另一份域。不要和出图绑在同一只 Worker 上。人看 URL 就该知道这只手干什么。

| | |
| --- | --- |
| 仓 | `aicodewith-team/aicodewith-social-mcp` |
| 语言 | TypeScript |
| 运行时 | Cloudflare Worker，无状态 |
| 现网 | `https://social-mcp.aicodewith.ai/mcp` |
| 上游 | `https://api.aicodewith.ai`，Bearer 原样转 |
| Key | 和生图共用 `source=mcp`。网关按路径放行 |
| OAuth | 在网站完成，不占五把上限 |
| 失败 | HTTP 200 也可带 `{error}`。不要当成功 |
| 2026 commit | 7 |
| 2026 PR | 6 |

分域是产品承诺，不是运维洁癖。绑在同一只 Worker 上，发版会互相拖，查错会拿错口。接反一次，工具名单还在，干的事已经换了。

不要接到 `mcp.aicodewith.ai` 那只 Worker。不要接到 image worker。合 main 不等于 Worker 已发。
