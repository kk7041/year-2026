给运营 Agent 的眼睛。不是给用户的手，也不是改库的笔。点查是为了三分钟对上。全表扫会把生产拖死。

| | |
| --- | --- |
| 仓 | `aicodewith-team/aicodewith-ops-mcp` |
| 语言 | TypeScript |
| 运行时 | 个人 Cloudflare 账号 Worker，不是产品账号 |
| 库 | Hyperdrive `ops-pg`，生产只读。禁止全表扫，禁止任意 SQL |
| 数组 | PG `{a,b}` 字面量，不要 JS 数组 |
| 日志 | 美西 SLS 点查 |
| 对象 | 运营 Agent，不给用户面 |
| 不是 | 企微归档。那不在本仓 |
| 闸门 | 排障只读；写生产走运营后台 JSON + diff |
| 2026 commit | 12 |
| 2026 PR | 3 |

个人账号是故意的。产品 Worker 管用户的手。运营点查是另一套入口、另一套钥匙。混进产品账号，发版会碰到用户会话。

给运营只发门户地址。不要发上游 Bearer。看见了不等于可以改。
