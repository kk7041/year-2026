# 栈与数字

看这张表之前，先对齐它「不是什么」：`crm-workbench` 不是用户控制台，不是客服发券后台，也不是财务开票后台。

| 项 | 说明 |
| --- | --- |
| 仓库 | `aicodewith-team/crm-workbench` |
| 可见性 | 私有 |
| 语言 | TypeScript |
| 定位 | 运营侧 CRM 工作台：跟进客户、记录进度、维护名单 |
| 2026 commit | 6 |
| 2026 PR | 3 |

## 四套界面的明确边界

- **用户面**：`claude-code-dashboard-global`（建 Key、充值、看用量、进 Studio）
- **客服与运营操作面**：`acw-support-console`（调限额、发体验金、风控封 Key）
- **财务与开票面**：`aicodewith_admin`（开票、补开、红冲）
- **客户跟进面**：`crm-workbench`（本仓，只记跟进与名单，不发 Key、不动余额、不开票）

不要把这四套职责重新揉回同一个仓库或侧栏。
