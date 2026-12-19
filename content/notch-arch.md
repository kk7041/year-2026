刘海还是那个刘海，只是把里面换成了渠道灯。fork 它不是为了再做一个播放器，而是因为值班已经坐在电脑前，不能每次都切去控制台翻健康页。

## 改了什么、没改什么

- **已拆除**：上游音乐播放器、Now Playing、Apple Music / YouTube Music 集成、频谱可视化，以及设置里的上游 GitHub 入口；同时关闭了 Sparkle 自动更新，防止官方包覆盖本机功能。
- **仍保留**：日历、Shelf、摄像头镜像、电池、音量 / 亮度 HUD。这些依然是刘海该干的事，渠道灯直接叠在上面，不用另开一个菜单栏 App。

## 数据路径

刘海灯不打控制台的 `channel-health`，也不塞登录 cookie，值和桌面 CHANNELS 卡片共用同一份公开 query，值班不必登录控制台。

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
 刚变红 → 弹 3 秒提示条，10 分钟冷却
```

- **UA 校验**：请求必须带浏览器 UA，否则 Grafana 返回 403。那不是故障，是公开查询用来防脚本扫描的。
- **口径一致**：底层数据源是渠道监控 Prometheus，而不是控制台登录态接口。探活成功定义与业务成功保持一致，避免出现“监控全绿、用户全红”的错觉。
- **告警克制**：灰比红更危险，红至少还在报，灰是数据停了。冷却机制是为了让人真正看见异常，而不是每秒闪烁逼人关掉。

## 签名与换包

本机没有 Apple Development 证书，执行 adhoc 签名时不要加 hardened runtime，否则嵌套 framework 会触发 `Abort trap 6`（看似 App 闪退，其实是签名策略把嵌套 framework 掐死了）。

换包流程固定为：退出 App → 整包替换 → 从里往外 adhoc 签名 → 重新打开。同时确保 Sparkle 保持关闭，否则下一次官方更新会把渠道灯换回音乐。
