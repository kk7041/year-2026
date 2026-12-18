源和账本同机，是为了少一台机器，不是为了共用一张表。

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
| 2026 commit | 81 |
| 2026 PR | 36 |

集合是文档、导航、路由。先发 CMS，再发文档站。
