俄语市场要一份自己的 LLM API 产品。不要把 AICodeWith 翻译过去。人从 apiruna.ai 走进来，看到的是另一套官网和控制台，不是中文站换了 locale。

仓：`aicodewith-team/apiruna-dashboard`（私有）。2026-11-24 建仓。这一年 88 次 commit、37 个 PR。站点加控制台在这个仓。网关是另一只应用 `apiruna-proxy`，不在这里。

它干什么。登录、建 Key、看用量、充值、找客服。语言只留俄语和中文。支付只留加密货币。客服直跳 Telegram。GitHub 登录藏起来——那边的人不会拿 GitHub 当默认身份。

为什么独立。两套产品不抽共享 UI 包。抽一次，中文站的 DialogShell 和俄语站的支付页就会互相拖。账本也不共用：独立 PG、独立 Redis。俄语站限流打到主站，两边的人会同时 429。角色名撞遗留 schema 时，站会读到空表。`search_path=public` 必须钉死。

合 `main` 就是打 `apiruna.ai`。不要用 AICodeWith 那套「先预览再升」去理解它。人以为还在测，账本已经在生产。
