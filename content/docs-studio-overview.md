文档站必须独立出去。Payload 只当内容源，前端自己发。人打开 `docs.aicodewith.ai`，要的是开发者指南和接口说明，不是 CMS 后台，也不是 dashboard 里塞的帮助页。

仓：`aicodewith-team/aicodewith_docs_studio`（私有）。这一年 31 次 commit、15 个 PR。独立前端。locale 只有 zh / en。

它干什么。顶栏是开发者指南。侧栏是公开接口和模型调用。正文从 Payload 拉。图片仍走 `assets.aicodewith.ai`。人以为改了文档立刻上线，其实要等这个站重新预渲染。源在 CMS，面在这里。

为什么先发 CMS。五月把源从 Sanity 换成 Payload。十月才拍板独立站。源没站住就发前端，预渲染会打空。SSG 必须限流，否则随机 500——人刷新文档看到错误页，会以为产品文档不可信。

不要和 Mergio 文档混。那边是 `mergio-mintlify`。不要和 dashboard 营销页混。公开页还原成 React 组件，不要把 Chrome innerHTML 贴进来当预览。
