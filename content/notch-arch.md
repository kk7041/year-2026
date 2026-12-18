## 改了什么、没改什么

上游音乐播放器、Now Playing、Apple Music / YouTube Music、`MediaRemoteAdapter`、频谱可视化已拆掉。设置里不再放上游 GitHub 入口。Sparkle 自动更新已关，避免官方包覆盖本机功能。

仍保留：日历、Shelf、摄像头镜像、电池、音量 / 亮度 HUD。

## 数据路径

不打 `/api/user/channel-health`，不塞登录 cookie。

```
刘海灯 / Channels Tab
        │
        ▼
 Grafana 公开 dashboard 面板 query
 Claude=3  GPT=9  Gemini=15  DeepSeek=30
        │
        ▼
 成功率数字 → 灯色
 超过 120s 没刷新 → 灰
 刚变红 → 3 秒条，10 分钟冷却
```

必须带浏览器 UA，否则 Grafana 403。数据源是 `grafana.aicodewith.com` 渠道监控 Prometheus，不是 dashboard 登录态接口。

## 签名

本机没有 Apple Development 证书。adhoc 签名不要加 `--options runtime` / 默认 hardened runtime，否则嵌套 framework 会 dyld Abort trap 6。

换包：退 App → 删 `/Applications/Boring Notch.app` → `ditto` 整包 → 从里往外 `codesign --force --sign - --all-architectures`（不加 runtime）→ `open`。
