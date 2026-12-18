产品逻辑是「人以为发生了什么」和「账本实际发生了什么」必须对上。对不上的那次，优先改页面口径，不要先改网关价表。

## 目录是真源

生成页模型列表和参数一律读 `ai_models`：

- 定价 tab 看 `catalog_tabs`
- 生图 `image_studio`
- 生视频 `video_studio`
- 键 `size` / `resolution` / `n` / `images`

缺列就同一 PR 加列 + 灌种子。不要先写死 TypeScript 列表。2026-10-26 测库没有 schema 时写死过 `ComposerToolbar`，11-02 被纠正，作废。

决策模型进 `reasoning` tab。Jev、Muse Ember 这类不画鹈鹕。空 tab 会默认成 text，会误进官方画廊。标错 tab 改库，不要先改过滤。不要按 Meta 厂商整组挡，Llama 还要画。

Muse 聊天走 `muse_api`，Muse Image / Video 走 BeatAPI。`is_muse_model` 必须排除 `muse-image*` / `muse-video*`。

## Agent 向上兼容

范永鑫：「永远都是 agent 去向上兼容网关层。」

- Claude `/v1/messages`
- GPT `/v1/responses`
- Gemini 原生 generateContent，不要丢进 chat completions 让网关转
- 其余 chat completions

不要为某次 400 改网关 4xx 降级。GPT 会话级 `prompt_cache_key`，时钟作 trailing input，不进 `instructions`。记忆仍是 `input[0]`。

Studio 参考图：dashboard 把 URL 塞进 `<<studio_refs>>`，Worker 剥块后强制注入工具参数。角色 / 商品 / 风格走 `reference_images`，首尾帧走 `images`。两者同发 MCP 直接报错，不静默丢。上限按模型，不要一律 1–30。

## 过钱

账本在网关 + dashboard，Worker 不过钱。金额不用浮点。缺价拒绝。用户 4xx 和上游账拆开。探活成功定义和业务成功一致。

充值勾开发票：`invoiceSelected = needInvoice && invoiceInfo`。没抬头不算开票、不加 5% 税、不能下单。勾了没填要出「抬头不能为空」。补开弹窗直接填公司抬头，不要再链已经 redirect 掉的设置页。

消费返现看 `users.spend_rebate_progress_cny`，不 SUM 历史流水、不回填。条上不放领取按钮。「立即充值」旁一个「领取返现」，够 699 才亮，弹窗默认勾最高可领档。

加密货币默认关，只对自定义人民币余额，不能退、不能补开。美元 Stripe 入账换 CNY，美元单不开票。

## Key

模型权限走黑名单。缺字段或空数组 = 全开，新模型默认可用。故意关过的不要自动打开。

管理员停用的 Key 用户不能自己打开。风控停的可以。封账号不会自动停 Key，也不会踢已登录会话。

MCP OAuth 在网站完成。签发 `source=mcp` 的 Key，不占五把上限。生图和社媒共用，网关按路径放行。不要免费额度线路，不要把用户贴的 Key 发到 `/api/*` 或 PostHog。鹈鹕页 Key 只在 `localStorage`。

## 运营写生产

先查现值 → 给 diff → 明确确认。模型卡片走 `/api/admin/ai-models`，不要直接改 PG。定价档位不要让范永鑫拍，评论 @ 春秋和子扬。

飞书没 @zeus 不说话，`AWC_问题` 除外。同一会话只跑最新一条，新消息 abort 当前 turn。话题群回原帖。对照内容蓝卡，给人看的任务橙卡，PR 单独成段。

## 合 main ≠ 现网

dashboard 看 Dokploy。Agent Worker 看 `deploy-api.sh` 的 etag。CMS 看 Payload 是否 `publish.py`。页面上了、cron 没跑、Worker 没发，是三种不同的「没上」。
