文档站必须独立出去。Payload 只当内容源，前端自己发。

人打开 `docs.aicodewith.ai`，要的是开发者指南和接口说明，不是 CMS 后台，也不是 dashboard 里塞的帮助页。

帮助跟控制台捆在一起时，改一句调用说明就要发一版会过钱的站。

仓：`aicodewith-team/aicodewith_docs_studio`（私有）。这一年 31 次 commit、15 个 PR。独立 SSG。locale 只有 zh / en。现网 `docs.aicodewith.ai`。

它干什么。顶栏是开发者指南。侧栏是公开接口和模型调用。正文从 Payload 拉。图片仍走 `assets.aicodewith.ai`。

这是给第一次打 API 的人看的路，不是给运营改卡片的后台。

为什么单独成仓。源和面不是同一种故障。CMS 挂了，编辑改不了字。文档站挂了，用户看不到指南。控制台必须还能充值。三件事绑在一个进程里，人分不清是哪一张面坏了。

为什么先发 CMS。五月把源从 Sanity 换成 Payload。十月才拍板独立站。源没站住就发前端，预渲染会打空。人刷新看到空白或 500，会以为产品文档不可信。

SSG 必须限流。预渲染曾经把 CMS 连接打满，随机 500。人以为文档站挂了，其实是源被自己打爆。限流之后，发文档不再跟编辑后台抢。

模块含义。顶栏告诉人「这是开发者指南」。侧栏告诉人「接口和模型从这里进」。正文是 CMS 里那一篇，不是这个仓里手写的 Markdown。图是公开域上的 URL，不是 Payload media。

人以为改了文档立刻上线。其实要等这个站重新预渲染。源在 CMS，面在这里。合 main 不等于文档已烘出来。

不要和 Mergio 文档混。那边是 `mergio-mintlify`。不要和 dashboard 营销页混。不要接俄语包——俄语产品在 ApiRuna。

公开页还原成 React 组件，不要把 Chrome innerHTML 贴进来当预览。人看见的是指南，不是粘贴进去的网页残骸。
