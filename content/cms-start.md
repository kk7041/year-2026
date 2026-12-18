CMS 是源，不是站。人打开 `cms.aicodewith.ai` 是为了改字，不是为了给用户看。用户看的是后来的文档站。

写文档走 Markdown upsert。agent 走文档 MCP：list / get / upsert。集合只有文档、导航、路由。不要在这里做控制台，也不要在这里做定价计算器。改完一篇，文档站去拉，dashboard 不用发版。

库必须切开。内容在 `payload_cms`。账本在 `claude_code`。同机，不是同一份。应用角色连接上限 80。把 CMS 连到账本，客服会在文档后台看见余额；把账本连到 CMS，发文档会锁住充值。

图不进 Payload media。公开域仍是 `assets.aicodewith.ai`。文档里贴的是 URL，不是 CMS 自己存的文件。SSG 必须限流，否则预渲染随机 500——人会以为文档挂了，其实是 CMS 连接被打满。

人以为改完立刻上线。其实源先站住，面再烘。先发 CMS，再发文档站。公开页还原交付 React 组件，别拿 Chrome dump 的 innerHTML 当预览。

学到的：源没站住，前端再漂亮也是空壳。连接上限是产品承诺，不是数据库调参。
