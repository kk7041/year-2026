下面的清单不是简单的仓库名片，而是这个控制台在 2026 年演进后的骨架记录。每一项技术选型背后，都对应着一条线上真实踩过的坑：人看见的页面口径必须和账本对齐，模型目录必须统一从数据库读取，大文件上传不能再把主站热路径拖死。

| 维度 | 现状与约定 |
| --- | --- |
| 代码仓库 | `aicodewith-team/claude-code-dashboard-global`（私有） |
| 语言与框架 | TypeScript，Next.js 15 + React 19 |
| 认证体系 | Supabase 管浏览器会话；内部业务 ID 给网关与账本 |
| 现网托管 | 洛杉矶 Dokploy；PR 预览域名 `*.aicodewith.dev` |
| 文件存储 | Cloudflare R2 `user_upload/`，公开访问域 `assets.aicodewith.ai` |
| 运行日志 | 阿里云 SLS `aicodewith_web`（Dokploy 容器 stdout） |
| 模型目录 | 共享 `ai_models` 表，驱动定价页、Studio、`/pelican-test` 画廊与 MCP |
| 资金弹窗 | `DialogShell` + 铺满视口的 `.billing-portal`（与 `.billing-scope` 隔离） |
| 账务关键字段 | `invoiceSelected`（开票抬头校验）、`spend_rebate_progress_cny`（返现进度） |
| 2026 年产出 | 812 次 commit，555 个 PR |

## 为什么必须这样搭配

这套技术栈里的每一行都不是凭空凑出来的。认证层把登录 UUID 和业务 ID 拆开，是因为混用一次就会让用量统计和资金流水彻底对不上人；用户上传的参考图剥离到 R2 的 `user_upload/` 目录，是因为早期直接把图片塞进主站请求曾经拖死过整个控制台热路径。

日志单独接入阿里云 SLS 的 `aicodewith_web`，则是为了把排查路径理清：页面渲染、登录态或 SSR 出了问题，直接看 `aicodewith_web` 的容器 stdout，不必跑去翻 Rust 网关按 `req_` 组织的代理日志。同样地，定价页、Studio 参数面板、`/pelican-test` 官方画廊和 MCP 模型列表全部读取同一张 `ai_models` 表，确保运营改一处模型配置，四个地方同时生效，彻底告别前端硬编码。

在前端样式隔离上，充值页为了做响应式布局保留了带 containment 的 `.billing-scope`，而所有涉及付款、开票和返现的 `DialogShell` 弹窗则必须通过独立的 `.billing-portal` 挂载到视口顶层。两套容器不能合并，否则不是弹窗被裁掉半截，就是充值页布局塌陷。

## 与相邻仓库的边界

虽然 `claude-code-dashboard-global` 是 2026 年提交量最大、迭代最密的前端仓库，但我们始终坚持不把所有后台都塞回这里：

- **客服与日常运营**留在 `acw-support-console`，专门处理用户并发限额、发体验券、风控封 Key 等操作。
- **财务与开票审批**留在 `aicodewith_admin`，与面向普通用户的控制台域名和角色彻底隔离。
- **网关与执行层**分别留在 Rust 网关仓与 Cloudflare Worker 仓，控制台只负责界面交互与状态展示，不直接过钱，也不直接充当远程执行节点。
- **部署环境**以洛杉矶 Dokploy 为准，Vercel 上的 `exit-sea` 仅用于历史或特定对照，不再作为主站现网入口。
