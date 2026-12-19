`aicodewith-team/aicodewith_cms` 的技术选型非常克制：用最少、最稳的组件把「内容源」和「账本、前端渲染」彻底切开。数据库和生产账本同机部署是为了减少一台机器的维护负担，而不是为了在表结构上凑到一起。

| 维度 | 现状与约定 |
| --- | --- |
| 代码仓库 | `aicodewith-team/aicodewith_cms`（私有） |
| 开发语言 | TypeScript |
| 运行框架 | Payload（纯 Headless CMS 模式） |
| 现网入口 | `cms.aicodewith.ai` |
| 内容数据库 | `payload_cms`（同机分库，应用连接上限 80） |
| 隔离边界 | 与同机生产账本 `claude_code` 严格隔离，互不跨库 |
| 静态图片 | 统一走 `assets.aicodewith.ai`，不进 Payload media |
| 写入通道 | Markdown `upsert` API；文档 MCP（`list` / `get` / `upsert`） |
| 核心集合 | 文档、导航、路由 |
| 2026 年产出 | 81 次 commit，36 个 PR |

## 为什么是这样的组合

- **纯 Headless 模式**：Payload 只负责存储与管理结构化内容，编辑在 `cms.aicodewith.ai` 改好字后，由下游独立的文档站通过接口拉取并预渲染，确保文档更新与主站控制台发版完全解耦。
- **同机分库与 80 连接上限**：`payload_cms` 与 `claude_code` 共享宿主机但使用独立数据库和角色权限。因为存在 80 个并发连接上限，下游执行 SSG 静态生成时必须配好限流，避免预渲染流量把 CMS 后台拖进 500 报错。
- **外链图片与极简集合**：只保留文档、导航、路由三个核心集合，并且把图片全部留在 R2 公开域 `assets.aicodewith.ai`，既避免媒体文件撑爆数据库，也防止 CMS 后台日积月累膨胀成另一套臃肿的业务系统。

上线协作时只需记住一条顺序铁律：**先发 CMS，再发文档站，SSG 必须限流**。
