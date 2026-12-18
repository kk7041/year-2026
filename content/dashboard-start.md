这一年 dashboard 从中转站后台长成完整产品面。

- 账户、密钥、并发、模型访问组
- 充值、发票、使用证明、返佣
- 定价页、模型卡片、Studio、MCP 配置抽屉
- 公开落地页、多语言、SEO、鹈鹕验证画廊
- 运营后台 JSON：改模型、改价、发券、封号都走接口，不直接改库

现网和 PR 预览都在 Dokploy，不是 Vercel。容器 stdout 进 SLS `aicodewith_web`，查控制台不要拿 agent/gateway 口硬套。用户上传走 R2 `user_upload/`，公开域 `assets.aicodewith.ai`。

学到的：金额路径不能靠感觉。合 main 不等于现网已发。公开页参数要读库，不要先写死 TypeScript 列表。
