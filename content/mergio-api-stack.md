`aicodewith-team/mergio-api` 选择 Rust，是为了保证 Mergio 订阅账本与 Agent 运行时调度的稳定与可靠，而不是再重写一套 API 中转网关。

这条后端热路径的核心是订阅额度入账与流式断开结算，而非人民币多渠道轮询。如果照搬 `proxy_project_rust` 的逻辑，会把两套产品的账目揉成一团。

| 项目 | 说明 |
| --- | --- |
| 仓库 | `aicodewith-team/mergio-api` |
| 主要语言 | Rust |
| 产品定位 | Mergio 独立后端（鉴权、账本、计费、Agent 调度） |
| 明确区分 | 不是中转站网关 `proxy_project_rust` |
| 关联仓库 | 前端在 `mergio-web`，文档在 `mergio-mintlify` |
| Staging 环境 | `dokploy.mergio.dev`（非洛杉矶生产环境） |
| 2026 年提交 | 19 次 commit / 9 个 PR |

### 核心铁律

订阅入账必须幂等，流式计费必须在断开时完成结算，且绝不与 AICodeWith 混用 PostgreSQL 与 Redis。
