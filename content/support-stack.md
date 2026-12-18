运营后台是按钮，不是数据库客户端。JSON 先 diff 再确认，是因为手改库事后对不上是谁点的。分析走 Umami，是因为短链漏斗不该去扫业务库。

| | |
| --- | --- |
| 仓 | `aicodewith-team/acw-support-console` |
| 语言 | TypeScript / Next.js |
| 写生产 | JSON。先 diff，再确认 |
| 分析 | Umami 短链漏斗 |
| 模型卡片 | `/api/admin/ai-models`。`catalog_tabs` / `image_studio` / `video_studio` |
| 2026 commit | 161 |
| 2026 PR | 74 |

为什么这些行要在。写生产走 JSON，是因为排障和改账是两套闸门。模型卡片走同一张表，是因为定价、Studio、画廊、MCP 必须一起对。分析单独走 Umami，是因为漏斗不是余额。

发票财务在 `aicodewith_admin`。点查生产在运营 MCP。不要把三件事塞回 dashboard。
