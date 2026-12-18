Mergio 自己的 Rust API。不是中转站网关。人在网页里让 Agent 干活，手从这里出去。账本、会话、技能运行时认的是这份，不是 `proxy_project_rust`。

仓：`aicodewith-team/mergio-api`（私有）。这一年 19 次 commit、9 个 PR。提交少，是因为面在 `mergio-web`，这里只扛协议和过钱。

它干什么。给前端一个稳定的后端：鉴权、订阅额度、流式计费、Agent 调用。断开时要结算。webhook 打两次，额度只能加一次。人看见聊天还在流，账单必须已经按断开那一刻认完。

为什么不是 `proxy_project_rust`。那份网关是 AICodeWith 的热路径：Key、渠道、人民币账本。Mergio 要托管 Agent，租户和订阅模型都不一样。混用一次，中转站的并发槽会变成 Mergio 的限额，两边的人同时觉得产品撒谎。

前端密、API 疏，是分工。改协议来这里。改人碰到的面去 `mergio-web`。
