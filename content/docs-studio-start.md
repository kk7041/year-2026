人进来先看顶栏。开发者指南在上面。公开接口和模型调用在侧栏。这是给第一次打 API 的人看的路，不是给运营改卡片的后台。

内容只从 Payload 拉。CMS 没发，这个站没有源。locale 只有 zh / en，不要接俄语包——俄语产品在 ApiRuna。图片仍走 `assets.aicodewith.ai`，不进 Payload media。文档里的图挂了，先看公开域，再看 CMS。

SSG 必须限流。预渲染曾经把 CMS 连接打满，随机 500。人以为文档站挂了，其实是源被自己打爆。限流之后，发文档不再跟编辑后台抢。先发 CMS，再发这个站。公开页还原交付 React 组件，别拿 Chrome dump 的 innerHTML 当预览。合 main 不等于文档已烘出来。
