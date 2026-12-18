灯在刘海上，是为了值班不必打开控制台。数字少，是因为灯要稳，不要每周换皮。

公开 query 必须带浏览器 UA，是因为 Grafana 不要脚本扫。adhoc 不要 hardened runtime，是因为嵌套 framework 会被掐死。Sparkle 已关，是因为官方包会把灯盖回去。

| | |
| --- | --- |
| 仓 | `kk7041/acw-notch` |
| 语言 | Swift |
| 上游 | Boring Notch 2.7.3。音乐已拆 |
| 许可 | GPL-3.0 |
| 数据 | `grafana.aicodewith.com` 公开 query |
| 灯 | 绿 / 黄 / 红 / 灰 |
| 签名 | adhoc，不要 hardened runtime |
| 2026 commit | 8 |
| 2026 PR | 0 |

必须带浏览器 UA，否则 Grafana 403。不打 dashboard 登录接口，不塞 cookie。Sparkle 已关。灰比红更危险。
