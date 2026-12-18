刘海还是那个刘海。里面换成渠道灯。fork 不是为了再做一个播放器，是因为值班已经坐在电脑前，不能再打开控制台找健康页。

## 改了什么、没改什么

上游音乐播放器、Now Playing、Apple Music / YouTube Music、频谱可视化已拆掉。设置里不再放上游 GitHub 入口。Sparkle 自动更新已关，避免官方包覆盖本机功能。

仍保留：日历、Shelf、摄像头镜像、电池、音量 / 亮度 HUD。那些还是刘海该干的事。渠道灯叠在上面，不是另开一个菜单栏 App。

## 数据路径

不打 dashboard 的 channel-health，不塞登录 cookie。值班不必登录控制台。刘海灯和桌面 CHANNELS 卡片打同一份公开 query。

```
刘海灯 / Channels
        │
        ▼
 Grafana 公开 dashboard 面板 query
 grafana.aicodewith.com
 Claude / GPT / Gemini / DeepSeek
        │
        ▼
 成功率数字 → 灯色
 超过 120s 没刷新 → 灰
 刚变红 → 3 秒条，10 分钟冷却
```

必须带浏览器 UA，否则 Grafana 403。那不是故障，是公开查询不要脚本扫。数据源是渠道监控 Prometheus，不是控制台登录态接口。探活成功定义和业务成功一致，否则监控全绿、用户全红。刘海灯认的是同一份数字。

灰比红更危险。红至少还在报。灰是数据停了。不要每秒闪，人会关掉它。冷却是为了让人看见，不是为了热闹。

## 签名

本机没有 Apple Development 证书。adhoc 签名不要加 hardened runtime，否则嵌套 framework 会 Abort trap 6。人会以为 App 崩了，其实是签名策略把嵌套 framework 掐死。

换包：退 App，整包替换，从里往外 adhoc 签名，再打开。不要让官方 Sparkle 把灯盖回去。开着自动更新，下一次官方包会把渠换回歌。

人以为刘海灯打的是 dashboard 健康口。那要登录，值班就又回到控制台。人以为 Grafana 403 是故障。带浏览器 UA 才是这条路。
