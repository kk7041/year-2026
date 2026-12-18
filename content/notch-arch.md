## 改了什么、没改什么

上游音乐播放器、Now Playing、Apple Music / YouTube Music、频谱可视化已拆掉。设置里不再放上游 GitHub 入口。Sparkle 自动更新已关，避免官方包覆盖本机功能。

仍保留：日历、Shelf、摄像头镜像、电池、音量 / 亮度 HUD。刘海还是那个刘海。里面换成渠道灯。

## 数据路径

不打 dashboard 的 channel-health，不塞登录 cookie。值班不必登录控制台。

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

必须带浏览器 UA，否则 Grafana 403。数据源是渠道监控 Prometheus，不是控制台登录态接口。

## 签名

本机没有 Apple Development 证书。adhoc 签名不要加 hardened runtime，否则嵌套 framework 会 Abort trap 6。

换包：退 App，整包替换，从里往外 adhoc 签名，再打开。不要让官方 Sparkle 把灯盖回去。
