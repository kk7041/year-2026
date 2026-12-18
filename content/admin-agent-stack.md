这张表记下它为什么不是管家。

| | |
| --- | --- |
| 仓 | `kk7041/aicodewith_admin_agent` |
| 语言 | TypeScript |
| 飞书 | 长连接。业务群触发，确认卡去 admin 群 |
| 后台 | 客服控制台 JSON。不直连生产库 |
| 只读 | `query_logs`。不进确认流 |
| 2026 commit | 21 |
| 2026 PR | 5 |

后来的通用管家在 `aicodewith-zeus`。这里停在「点确认才动余额」。不要把排障和记忆写回来。
