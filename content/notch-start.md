刘海收起：四盏灯。绿 ≥99，黄 95–99，红 <95 或无数字，灰 = 超过 120 秒没刷新。灰比红更危险——红至少还在报，灰是数据停了。

展开 Channels 页：成功率、缓存复用、TTFB。某渠道刚变红弹 3 秒条，每个 provider 10 分钟冷却。不要每秒闪，人会关掉它。

数据走 Grafana 公开查询 `grafana.aicodewith.com`。必须带浏览器 UA，否则 403。不打 dashboard 的 channel-health。不塞登录 cookie。刘海灯和桌面 CHANNELS 卡片打同一份公开 query。这让值班不必登录控制台。

本机没有 Apple Development 证书。adhoc 签名不要加 hardened runtime，否则嵌套 framework 会 Abort。换包：退 App，整包覆盖，从里往外签，再打开。Sparkle 自动更新已关，避免官方包把四盏灯盖回去。

人以为刘海灯打的是 dashboard 健康口。那要登录，值班就又回到控制台。人以为 Grafana 403 是故障。那是公开查询不要脚本扫。人以为灰和红一样急。灰是数据停了。

学到的：灯在刘海上，是为了值班不必打开控制台。红了抬眼就能看见。官方包会把灯盖回去，所以 Sparkle 必须关。
