密，是因为产品在换主场。栈要能托住 Agent，不是再托一套中转站。

人进来是为了养一个能干活的 Agent。注册、onboarding、订阅、聊天必须在同一张面上讲清楚。协议另走 API。说明另走文档站。

| | |
| --- | --- |
| 仓 | `aicodewith-team/mergio-web` |
| 语言 | TypeScript |
| 产品 | 托管能干活的 Agent |
| 注册 | 之后必须 onboarding |
| 订阅 | 入账不能重复发额度 |
| 计费 | 流式断开时结算 |
| staging | `dokploy.mergio.dev`，不是洛杉矶生产 |
| 相邻 | API 在 `mergio-api`，文档在 `mergio-mintlify` |
| 2026 commit | 300 |
| 2026 PR | 134 |

不要和 AICodeWith 混部署、混域名、混租户。公开仓 Hermes 是运行时上游，不是主站产品。
