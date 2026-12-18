Rust 在这里，是为了 Mergio 的账本和运行时，不是为了再写一只中转网关。

热路径上过的是订阅和断开结算，不是人民币渠道循环。抄 `proxy_project_rust` 会把两套产品揉成一套假账。

| | |
| --- | --- |
| 仓 | `aicodewith-team/mergio-api` |
| 语言 | Rust |
| 产品 | Mergio 后端 |
| 不是 | `proxy_project_rust` |
| 前端 | `mergio-web` |
| 文档 | `mergio-mintlify` |
| staging | `dokploy.mergio.dev`，不是洛杉矶生产 |
| 2026 commit | 19 |
| 2026 PR | 9 |

订阅入账要幂等。流式计费断开时结算。不要混 AICodeWith 的 PG 和 Redis。
