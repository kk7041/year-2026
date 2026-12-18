日志、监控、分析是三套，不要拿错。

## SLS

排障第一口。美西三份 LogStore 合同见「SLS」页。zeus 内核 `sls_query` 直打 GetLogs。不要绑阿里云官方 SLS MCP 当生产入口。

## Grafana

`grafana.aicodewith.com` 企业版。渠道监控 Prometheus dashboard。刘海灯和 Omarchy CHANNELS 卡片都打这份公开 query，必须带浏览器 UA，否则 403。不打 dashboard `/api/user/channel-health`，不塞登录 cookie。

看成功率、缓存命中、TTFB。账号只读。basic auth 不进这页。

## PostHog

主站产品分析。现网 dashboard 在 Dokploy，不在 Vercel。浏览器事件走同源 `/ingest`，转发前去掉 Cookie 和会话 Authorization。不要 `next.config` rewrites，会把登录态原样转给 PostHog。

核心漏斗：浏览、注册、建 Key、看教程、第一次 API 成功、看定价、开始结账、支付失败、支付完成。收入和成本仍以 PostgreSQL 为准，PostHog 不算账。OEM 站点不串。输入框 / Key / Agent 消息不要挂采集属性。

## 画廊 cron

官方鹈鹕画廊是 Dokploy cron，服务端 Key，表一行一模型。用户贴的 Key 只在浏览器。刷新日志在 `aicodewith_web`，事件 `cron.pelican_gallery.refreshed`。
