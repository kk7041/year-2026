把灯放进刘海，是为了值班时不必打开控制台。栈里的组件和数字不多，因为监控灯要稳，不需要每周换皮。

几条硬约束：公开 query 必须带浏览器 UA，否则 Grafana 返回 403；adhoc 签名不要加 hardened runtime，避免嵌套 framework 被系统掐死；Sparkle 自动更新必须关闭，防止官方包把渠道灯覆盖回去。

| 项目 | 说明 |
| --- | --- |
| 仓库 | `kk7041/acw-notch` |
| 语言 | Swift |
| 上游 | Boring Notch 2.7.3（已拆除音乐播放功能） |
| 许可 | GPL-3.0 |
| 数据源 | `grafana.aicodewith.com` 公开 query |
| 状态灯 | 绿 / 黄 / 红 / 灰（灰比红更危险） |
| 签名方式 | adhoc（禁用 hardened runtime） |
| 2026 commit | 8 |
| 2026 PR | 0 |
