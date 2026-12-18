栈切开，是因为市场切开。共用一套会把俄语站做成翻译。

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
| 2026 commit | 88 |
| 2026 PR | 37 |

两个产品不抽共享 UI 包。隐藏 GitHub 登录。
