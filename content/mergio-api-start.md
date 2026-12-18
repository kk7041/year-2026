和 `proxy_project_rust` 不是同一个网关。Mergio 自己的后端。人问「这枪有没有扣」，不要去翻 AICodeWith 的 `claude_code`。

前端把注册、onboarding、聊天面铺开。这里认订阅、认额度、认断开结算。`invoice.paid` 打两次，只能入一次。流还在走，连接断了，账单也要落。人关掉标签当免费，账本不认。

不要把渠道路由、人民币账本、中转站那套 Key 鉴权抄过来。那是另一条产品线。Mergio 的租户、域名、部署都不和 AICodeWith 共用。staging 面板在 `dokploy.mergio.dev`，也不是洛杉矶生产 Swarm。

改协议来这里。改人碰到的面去 `mergio-web`。提交少不等于不重要。协议错了，300 次前端 commit 也救不回一笔重复发的额度。

人以为仓名带 rust 就是中转站网关。那份网关是 Key、渠道、人民币账本。人看见支付成功动画，要以 webhook 入账为准，而且只能入一次。人以为 staging 就是现网。面板在 `dokploy.mergio.dev`，账本不在那。

学到的：仓名带 rust 不等于同一只网关。断开结算和幂等入账是同一条钱的原则。
