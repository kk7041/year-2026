Mergio 自己的 Rust API。不是中转站网关。

人在网页里让 Agent 干活，手从这里出去。账本、会话、技能运行时认的是这份，不是 `proxy_project_rust`。

仓名带 rust 不等于同一只网关。

仓：`aicodewith-team/mergio-api`（私有）。这一年 19 次 commit、9 个 PR。提交少，是因为面在 `mergio-web`，这里只扛协议和过钱。前端密、API 疏，是分工，不是这条线不重要。

它干什么。给前端一个稳定的后端：鉴权、订阅额度、流式计费、Agent 调用。断开时要结算。webhook 打两次，额度只能加一次。

人看见聊天还在流，账单必须已经按断开那一刻认完。

为什么不是 `proxy_project_rust`。那份网关是 AICodeWith 的热路径：Key、渠道、人民币账本。Mergio 要托管 Agent，租户和订阅模型都不一样。混用一次，中转站的并发槽会变成 Mergio 的限额，两边的人同时觉得产品撒谎。

不要把渠道路由、人民币账本、中转站那套 Key 鉴权抄过来。那是另一条产品线。Mergio 的租户、域名、部署都不和 AICodeWith 共用。staging 面板在 `dokploy.mergio.dev`，也不是洛杉矶生产 Swarm。

模块含义。鉴权认出这个产品的人。订阅额度认钱。流式计费认断开那一刻。Agent 调用把网页上的手变成真正的动作。四件事绑在中转网关上，Key 限额和订阅积分会抢同一张表。

人以为发生了什么，必须和这份账本对上。人问「这枪有没有扣」，不要去翻 AICodeWith 的 `claude_code`。人关掉标签当免费，账本不认。人看见支付成功动画，要以 webhook 入账为准，而且只能入一次。

协议错了，300 次前端 commit 也救不回一笔重复发的额度。改协议来这里。改人碰到的面去 `mergio-web`。说明去 `mergio-mintlify`。三仓不要揉成一只网关。

staging 看起来像现网，账本不在那。合 main 也不等于中转站那套预览流程。

Mergio 的钱只认这份 API。
