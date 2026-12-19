# 栈与数字

俄语市场需要一张独立的产品面，而不是主站换一套 locale。只要支付、登录、客服或账本中有一项还绑在中文站上，产品就会退化成镜像。因此，`aicodewith-team/apiruna-dashboard` 从代码仓库到数据库、缓存都与主站完全切开。

## 技术栈与 2026 年数据

| 项目 | 说明 |
| --- | --- |
| 代码仓库 | `aicodewith-team/apiruna-dashboard`（私有） |
| 主要语言 | TypeScript |
| 线上域名 | `apiruna.ai`（合入 `main` 即发布至生产） |
| 账本数据库 | 独立 Postgres（固定 `search_path=public`） |
| 缓存与限流 | 独立 Redis（与主站生产完全隔离） |
| 关联网关 | 独立应用 `apiruna-proxy` |
| 支持语言 | `ru` / `zh` |
| 支付方式 | 仅支持加密货币 |
| 登录策略 | 隐藏 GitHub 登录 |
| 客服入口 | Telegram |
| 2026 年 commit | 88 |
| 2026 年 PR | 37 |

## 关键约束

- **不抽共享 UI 包**：主站与俄语站各自维护组件，互不拖累。
- **合 `main` 即生产**：没有「先看预览再升级」的缓冲层，合入前需确认账本与配置已就绪。
