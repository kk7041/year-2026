# 技术栈与关键事实

`aicodewith-team/aicodewith-ops-mcp` 是运营 Agent 的「眼睛」：三分钟内通过精确点查定位问题，同时与写库权限和用户侧服务彻底隔离。

| 项目 | 说明 |
| --- | --- |
| 仓库 | `aicodewith-team/aicodewith-ops-mcp`（私有） |
| 语言与运行时 | TypeScript / 个人 Cloudflare 账号 Worker（与 `tiny-meadow` 隔离） |
| 数据库 | Hyperdrive `ops-pg`（生产只读，禁止全表扫描与任意 SQL） |
| 数组参数 | 必须使用 PG 字面量 `{a,b}`，不可直接传 JS 数组 |
| 日志系统 | 美西 SLS 精确点查 |
| 服务对象 | 内部运营 Agent（不向外部用户开放） |
| 不包含 | 企业微信实时查询（位于 `wecom-mcp.tbug.cc`）与历史归档（位于 `wecom.mergio.app/api/mcp`），均不接反 |
| 权限闸门 | 排障只读；写生产走运营后台 JSON 接口 + diff 确认 |
| 2026 统计 | 12 次 commit，3 个 PR |

**注意**：仅向运营提供门户地址（邮箱 OTP），不发上游 Bearer；看见了数据不等于可以修改数据。
