`aicodewith-team/mergio-mintlify`（私有）是 Mergio 独立的帮助与开发者文档站，基于 Mintlify 将 MDX 源文件编译为静态文档页面。2026 年全年共完成 **2 次 commit、0 个 PR**。

### 为什么文档必须独立

虽然两套产品的帮助中心看起来都是“文档”，但面向的读者、产品形态与账本完全不同。如果把 Mergio 的说明和 AICodeWith 的 dashboard 文档混写在一起，API Key 的调用教程就会串进 Mergio 的 onboarding 流程，而 Mergio 的订阅说明也会混入中转站的发票页面——最终导致用户看错文档、进错控制台充值。

### 为什么提交如此克制

2026 年 Mergio 的主战场在 `mergio-web`，核心任务是把托管 Agent 跑通、养起来，而不是先把帮助中心写厚。因此文档站刻意保持精简，只记录产品和账本已经明确落地的规则：

- 注册后必须完成 onboarding
- 订阅入账幂等，不重复发额度
- 流式计费在连接断开时自动结算

文档写得过满，页面上的承诺就会跑到真实账本和产品能力前面。

### 技术与内容边界

- **纯 MDX 仓库**：结构非常薄，MDX 是正文，Mintlify 负责编译与独立导航，不使用 AICodeWith 文档站的顶栏与侧栏布局。
- **不接入 CMS 链路**：本仓库的源不在 `aicodewith_cms`，也不在 `aicodewith_docs_studio`；内部没有 Payload 集合，也不支持 `payload_cms` 的 upsert API。
- **明确维护入口**：修改 Mergio 帮助文档请直接更新本仓；修改 AICodeWith 开发者指南请走 CMS 与 `docs.aicodewith.ai`。不要用主站文档站的 SSG 来构建本仓库。
