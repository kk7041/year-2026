MacBook 刘海上看渠道还活不活。不必打开控制台，不必登录 dashboard。值班抬眼就知道哪条渠在抖。

仓：`kk7041/acw-notch`（私有，Swift）。2026-12-01 建仓。GPL-3.0，改自 Boring Notch 2.7.3。这一年 8 次 commit、0 个 PR。

它干什么。刘海收起是四盏灯：Claude / GPT / Gemini / DeepSeek。展开是 Channels：成功率、缓存复用、TTFB。数据走 Grafana 公开查询，不打登录接口，不塞 cookie。

为什么要 fork 一个音乐播放器。上游会播歌、会 Now Playing。值班要的不是歌，是渠。拆掉音乐、关 Sparkle，避免官方包覆盖本机功能。保留日历、Shelf、电池、音量亮度 HUD——那些还是刘海该干的事。

感性逻辑。渠道红了，人还在控制台里找健康页，已经晚了。灯在刘海上，红了抬眼就能看见。必须带浏览器 UA，否则 Grafana 403。那不是故障，是公开查询不要脚本扫。
