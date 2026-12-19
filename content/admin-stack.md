# 栈与数字

`aicodewith-team/aicodewith_admin` 围绕「财务与开票收口」这一专门职责选型，不沿用客服后台的技术与权限结构。登录采用与 `dashboard` 同一套 Supabase JWT，既能明确识别「当前操作浏览器是谁」，又能防止财务入口与客服角色混用去修改用户并发。

## 技术栈与 2026 年数据

| 项目 | 说明 |
| --- | --- |
| 代码仓库 | `aicodewith-team/aicodewith_admin`（私有） |
| 主要语言 | TypeScript |
| 认证方式 | Supabase JWT（与 `dashboard` 共用，非自研 JWT） |
| 补开订单标识 | `orders.business_type=invoice_makeup`（发票仍挂原充值单） |
| 2026 年 commit | 32 |
| 2026 年 PR | 19 |

## 选型与边界说明

- **为什么单独拆分 `invoice_makeup`**：补开手续费在账本上是一张独立订单，但在开票时必须挂回原充值单并将两笔实付合并计入票面，因此需要明确的 `business_type` 区分。
- **为什么沿用 Supabase JWT**：财务入口需要严格的身份校验，不能再单独签发一套自研票据，与 `dashboard` 保持同一套登录体系最稳妥。
- **为什么仓内数字较小**：2026 年仅有 32 次 commit 与 19 个 PR，正是因为该仓库只负责财务开票收口，不承载客服日常工单。
- **与客服后台的边界**：客服后台 `acw-support-console` 负责发券、改限额等操作，本仓库不开设这些入口；用户在 `dashboard` 自主申请开票，财务在本仓库完成最终收口。
