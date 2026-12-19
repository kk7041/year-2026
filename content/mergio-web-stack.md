`aicodewith-team/mergio-web` 在 2026 年的高频迭代，源于产品重心向托管 Agent 平台的切换。这套技术栈的目标是稳住 Agent 的完整交互链路，而不是再搭一套 API 中转站。

注册、onboarding、订阅与聊天工作区全部收拢在同一套前端界面中；底层协议交由独立 API 处理，产品文档则放在独立的文档站维护。

| 项目 | 说明 |
| --- | --- |
| 仓库 | `aicodewith-team/mergio-web` |
| 主要语言 | TypeScript |
| 产品定位 | 托管能干活的在线 Agent |
| 注册链路 | 注册后必须完成 onboarding |
| 订阅规则 | webhook 入账幂等，严禁重复发额度 |
| 计费方式 | 流式输出在连接断开时自动结算 |
| Staging 环境 | `dokploy.mergio.dev`（独立于洛杉矶生产环境） |
| 关联仓库 | 后端 API 在 `mergio-api`，文档在 `mergio-mintlify` |
| 2026 年提交 | 300 次 commit / 134 个 PR |

### 边界说明

不与 AICodeWith 混用部署、域名与租户；公开仓库 Hermes（`NousResearch/hermes-agent`）仅作运行时上游，不属于主站自研代码。
