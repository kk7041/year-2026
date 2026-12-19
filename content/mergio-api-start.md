接手 `aicodewith-team/mergio-api` 时，最先要分清的是：**它和 AICodeWith 中转站的 `proxy_project_rust` 虽然都用 Rust 编写，但两者不是同一个网关。**

### 日常开发与排查原则

- **认准独立的账本与数据库**：如果用户反馈 Mergio 扣费异常或询问某次调用是否计费，不要去查 AICodeWith 的 `claude_code` 库。Mergio 的会话、账本与技能运行时只认这一份后端。
- **守住两条资金底线**：前端 `mergio-web` 负责铺开注册、onboarding 与聊天界面，而这里负责托底资金安全——`invoice.paid` 回调必须幂等入账（以真实入账为准，不以支付成功动画为准）；流式输出即便中途断开连接，也要按实际消耗完成结算。
- **不搬运中转站代码**：不要把 AICodeWith 的渠道路由、人民币账本或 API Key 鉴权体系直接复制过来，那是两条完全独立的产品线。

### 分工与环境区分

- **改哪里找哪里**：调整接口协议与计费规则来 `mergio-api`，调整用户界面去 `mergio-web`。提交量少不代表不重要，协议层的严谨性直接决定了整个平台的账目可信度。
- **分清 Staging 与生产**：`dokploy.mergio.dev` 只是 staging 控制面板，看起来像现网，但账本和容器并不在洛杉矶生产 Swarm 集群上，也不与 AICodeWith 共用租户、域名或部署。
