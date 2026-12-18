产品逻辑是两件事必须对上：人以为发生了什么，账本实际发生了什么。对不上的那次，优先改页面口径，不要先改网关价表。

生成页的模型列表和参数一律读 `ai_models`。定价看 `catalog_tabs`，生图 `image_studio`，生视频 `video_studio`。缺列就同一 PR 加列。十月测库没有 schema 时写死过工具栏，十一月被纠正，作废。人看到的尺寸、张数、片长，必须是库里的，不能是某次前端觉得好看的默认值。

决策模型进 reasoning tab。Jev、Muse Ember 不画鹈鹕。空 tab 会默认成 text，会误进官方画廊。标错 tab 改库，不要先改过滤。Llama 还要画，不要按 Meta 整组挡。Muse 聊天走 `muse_api`，Muse 图和视频走 BeatAPI。名字像 Muse 不等于同一条路。

范永鑫：「永远都是 agent 去向上兼容网关层。」Claude 走 Messages，GPT 走 Responses，Gemini 走原生 generateContent。不要为某次 400 改网关 4xx 降级。网关改了 4xx，所有客户端一起变钝；Agent 自己包一层，只有网页聊天变钝。

Studio 参考图：dashboard 把 URL 塞进 `<<studio_refs>>`，Worker 剥块后注入。角色和商品走 `reference_images`，首尾帧走 `images`。两者同发直接报错，不静默丢。上限按模型。人以为「同一张图」，协议上不是。静默丢会让人以为模型瞎了。

账本在网关。金额不用浮点。缺价拒绝。用户 4xx 和上游账拆开。勾开发票必须有抬头：`invoiceSelected` 没抬头不算开票、不加税、不能下单。消费返现看 `spend_rebate_progress_cny`，不 SUM 历史流水。条上不放领取按钮，够 699 才亮，默认勾最高可领档。人看见进度条，点下去必须能领到他以为的那一档。

Key 走黑名单。空 = 全开，新模型默认可用。管理员停的 Key 用户不能自己打开。封账号不会自动停 Key。MCP OAuth 在网站完成，不占五把上限。不要免费额度线路，用户贴的 Key 不进 `/api/*`。

运营写生产：先查现值，给 diff，确认再提交。合 main 不等于现网已发。页面上了、cron 没跑、Worker 没发，是三种不同的「没上」。人问「上了没」，先问是哪一种。
