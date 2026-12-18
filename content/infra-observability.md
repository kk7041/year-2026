日志、监控、分析是三套。拿错的那次，人会在渠道图上找页面 500，或在 PostHog 里对账。

排障第一口是 SLS。美西三份合同在 SLS 页。zeus 内核直打 GetLogs。不要绑阿里云官方 MCP 当生产入口。

渠道好不好看 Grafana。`grafana.aicodewith.com` 企业版，Prometheus 看板。刘海灯和桌面 CHANNELS 卡片都打这份公开 query，必须带浏览器 UA，否则 403。不打 dashboard 的健康接口，不塞登录 cookie。看成功率、缓存命中、TTFB。账号只读。这让值班不必登录控制台，也能看见哪条渠道在抖。

PostHog 是主站产品分析。现网 dashboard 在 Dokploy，不在 Vercel。浏览器事件走同源转发，转发前去掉 Cookie 和会话头。用框架重写会把登录态原样转给分析，等于把 Key 会话送给第三方。核心漏斗：浏览、注册、建 Key、看教程、第一次 API 成功、看定价、开始结账、支付失败、支付完成。谷底仍在第一次 API。收入和成本以 PostgreSQL 为准，PostHog 不算账。OEM 站点不串。输入框、Key、Agent 消息不要挂采集。

官方鹈鹕画廊是 Dokploy cron，服务端 Key，表一行一模型。用户贴的 Key 只在浏览器。刷新日志在 `aicodewith_web`。人说画廊空了，先看 cron 有没有跑，再看模型 tab 是不是被标成决策。
