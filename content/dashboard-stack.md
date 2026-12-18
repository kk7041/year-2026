这张表不是名片。它记下这个仓为什么长成这样：人看见的面必须和账本对上，目录必须从库里读，文件不能再拖死控制台。

| | |
| --- | --- |
| 仓 | `aicodewith-team/claude-code-dashboard-global` |
| 语言 | TypeScript |
| 运行时 | Next.js 15 + React 19 |
| 登录 | Supabase。业务 ID 给网关，登录 UUID 只给会话 |
| 现网 | 洛杉矶 Dokploy。PR 预览 `*.aicodewith.dev` |
| 文件 | R2 `user_upload/`，公开域 `assets.aicodewith.ai` |
| 日志 | SLS `aicodewith_web` |
| 目录 | `ai_models`。定价、Studio、画廊、MCP 共用 |
| 钱的弹窗 | `DialogShell`。portal 必须铺满视口 |
| 2026 commit | 812 |
| 2026 PR | 555 |

为什么这些行要在。登录拆两套 ID，是因为混用一次用量就对不上人。文件走 R2，是因为参考图曾经拖死热路径。日志单独进 `aicodewith_web`，是因为页面报错不该去翻网关 `req_`。目录共用一张表，是因为改一处必须四处一起对。

相邻仓：客服后台 `acw-support-console` 改限额和发券；管理后台 `aicodewith_admin` 开票。不要把三套后台揉回这一个仓。Vercel `exit-sea` 不当现网。
