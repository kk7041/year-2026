源和账本同机，是为了少一台机器，不是为了共用一张表。

Payload 只当 headless。编辑改字，站去拉。媒体不进这个库。账本更不进这个库。

| | |
| --- | --- |
| 仓 | `aicodewith-team/aicodewith_cms` |
| 语言 | TypeScript |
| 运行时 | Payload headless |
| 现网 | `cms.aicodewith.ai` |
| 内容库 | `payload_cms`。连接上限 80 |
| 账本 | 同机另一份 `claude_code`，不要混 |
| 图片 | `assets.aicodewith.ai`，不进 Payload media |
| 写口 | Markdown upsert。MCP list / get / upsert |
| 集合 | 文档、导航、路由 |
| 2026 commit | 81 |
| 2026 PR | 36 |

先发 CMS，再发文档站。SSG 必须限流，否则预渲染把源打满。
