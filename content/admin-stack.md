票是另一份工。栈按这份工选，不按客服后台选。登录跟 dashboard 同一套 Supabase JWT，是因为财务必须认「这个浏览器是谁」，又不能拿客服角色去改并发。

| | |
| --- | --- |
| 仓 | `aicodewith-team/aicodewith_admin` |
| 语言 | TypeScript |
| 登录 | Supabase JWT。不是自家 JWT |
| 补开 | `orders.business_type=invoice_makeup`。发票仍挂原充值 |
| 2026 commit | 32 |
| 2026 PR | 19 |

为什么这些行要在。补开单独成 `invoice_makeup`，是因为手续费是另一张单，票面却必须挂回原充值。登录写明 Supabase JWT，是因为财务口不能再签一套自己的票。数字小，是因为这个仓只做收口，不做客服日常。

客服后台 `acw-support-console` 发券、改限额。这里不开那些口。dashboard 给用户自己申请开票，财务在这里收口。
