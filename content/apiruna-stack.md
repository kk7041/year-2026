栈切开，是因为市场切开。共用一套会把俄语站做成翻译。

人要的是另一张面，不是另一份 locale。支付、登录、客服、账本只要有一项还绑着中文站，产品就还是镜像。

| | |
| --- | --- |
| 仓 | `aicodewith-team/apiruna-dashboard` |
| 语言 | TypeScript |
| 现网 | `apiruna.ai`。合 `main` 即生产 |
| 账本 | 独立 PG。`search_path=public` 钉死 |
| 限流 | 独立 Redis。不要和生产那份混 |
| 网关 | 另一只应用 `apiruna-proxy` |
| 语言包 | 只 ru / zh |
| 支付 | 只加密货币 |
| 客服 | Telegram |
| 登录 | 隐藏 GitHub |
| 2026 commit | 88 |
| 2026 PR | 37 |

两个产品不抽共享 UI 包。合 main 不等于「先看看」，账本已经在生产。
