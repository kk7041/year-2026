人看见的产品几乎都从这里出去。不是因为这个仓最大，是因为人从落地页走进来，要建 Key、充值、开票、进 Studio、开 Agent。这些面都在 dashboard。

三月之前没有这个站。中转站先有流量，后台却像内部工具：能发卡，讲不清楚目录，钱的弹窗对不上账本。这一年 812 次 commit、555 个 PR，主线就是把后台做成完整产品面。

它干什么。登录之后：账户、密钥、并发、模型访问组；充值、发票、使用证明、返佣。给还没登录的人：定价、模型卡片、Studio 落地页、多语言、SEO、鹈鹕验证画廊。运营改模型、改价、发券、封号，也从这里走 JSON，不直接改库。

为什么不拆成十个仓。人走的是一条路。拆开会让定价、Studio、画廊、MCP 列表各读各的名单。范永鑫原话：「这种参数肯定有接口读库，第一个版本就不能硬编码。」所以能力从 `ai_models` 读出来。改一处，四处要一起对。

钱的弹窗必须对上账本。充值、开票、返现都走 `DialogShell`。勾开发票必须有抬头。消费返现看累计进度，不 SUM 历史流水。人以为发生了什么，和账本实际发生了什么，对不上的那次优先改页面口径。

现网在洛杉矶 Dokploy，不是 Vercel。交 PR 等 `*.aicodewith.dev`。Vercel `exit-sea` 只留旧项目。上传走 R2 `user_upload/`，公开域 `assets.aicodewith.ai`。页面日志进 SLS `aicodewith_web`。合 main 不等于现网已发。

仓：`aicodewith-team/claude-code-dashboard-global`（私有）。Next.js 15 + React 19。
