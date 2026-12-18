十一月才开的仓，年底已经是独立站。

- 去多租户，i18n 只留 ru / zh
- 支付只留加密货币
- 客服直跳 Telegram
- 控制台俄语包和中文对齐

独立 Dokploy 项目，自己的 PG + Redis。合 `main` 就是打 `apiruna.ai`。网关是另一只应用，不在这个仓。两个产品不抽共享 UI 包。

学到的：`search_path=public` 必须钉死。生产迁移和切主域名要单独审批。
