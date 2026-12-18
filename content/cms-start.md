文档站和营销页从这里出去。定价、模型介绍、法律页、公告要能改而不发版整个控制台。

- 写文档 API：Markdown upsert
- 文档 MCP：list / get / upsert，给其它 agent 用

内容在 `payload_cms`，和生产账本 `claude_code` 同机不同库。应用角色连接上限 80。图片仍走 `assets.aicodewith.ai`，不进 Payload media。文档站 SSG 必须限流，否则预渲染随机 500。

学到的：公开页还原交付 React 组件，别拿 Chrome dump 的 innerHTML 当预览。
