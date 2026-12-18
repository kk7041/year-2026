客服丢过来一句报错的时候，最先坏的不是模型，是查错地方。

以前日志按「有没有 SLS」理解。Agent 会话、网关扣费、dashboard 页面，三件事会进同一张嘴。人拿 `req_` 去翻 Worker，或拿页面 500 去翻渠道表，十分钟就没了。所以美西 Project 里拆成三份，不要混。

`aicodewith_agent` 是会话和工具。Worker、生图 MCP 的转发都在这。人说「Agent 停了」「MCP 没出图」，来这里，过滤种类。

`proxy_project` 是 Rust 网关。`req_`、渠道、扣费、early_failure。人丢 request id，先点查这份，再看流水。不要先全表扫用户。

`aicodewith_web` 是 dashboard 容器 stdout，Dokploy 自托管，只留三十天。页面挂了、cron 没跑、官方画廊刷新失败，看这份。事件名能对上 `cron.pelican_gallery.refreshed`。不要拿 agent 口硬套。

上海那些 Project 列得出名字，这份钥匙读不了。Agent Chat 报错走美西。zeus 内核有 `sls_query`，直打 GetLogs。不要绑阿里云官方 SLS MCP 当生产入口——那份默认往国内 Project 走，查出来的不是现网。

风控页看原文已经改读库里的前缀。support 不再打 SLS 拼完整上下文。收益是客服页打开更快，完整原文也不再经一条临时查询在浏览器里过一遍。
