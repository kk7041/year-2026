文档站要独立出去，内容源不能再绑 Sanity。Payload 只当 headless：集合是文档、导航、路由。先发 CMS，再发文档站。人改一篇指南，不该发一版控制台。

仓：`aicodewith-team/aicodewith_cms`（私有）。这一年 81 次 commit、36 个 PR。生产 `cms.aicodewith.ai`。

它干什么。编辑写 Markdown，集合里长出文档、顶栏、侧栏、路由。对外有 upsert API。文档 MCP 给其它 agent：list / get / upsert。定价介绍、法律页、公告要从这里出去，不要再塞进 dashboard 仓库。

为什么同机另开库。内容在 `payload_cms`，和生产账本 `claude_code` 同机不同库。文档不进账本，账本也不该进文档站。连接上限 80。文档站预渲染曾经随机 500，原因是 SSG 把连接打满。限流之后，发文档不再跟 CMS 后台抢。

图片仍走 `assets.aicodewith.ai`，不进 Payload media。公开页还原交付 React 组件，别拿 Chrome dump 的 innerHTML 当预览。人看见的文档站是组件，不是粘贴进去的网页残骸。
