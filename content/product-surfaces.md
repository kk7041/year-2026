人碰到的面，按信任边界拆。

## 公开

落地页 `/ai-image` `/ai-video`。控制台短路径 `/dashboard/image` `/dashboard/video`。模板接口 public。参考视频可上传。

`/pelican-test` 七语，ISR 1 天。贴 Key 浏览器直打网关。官方画廊匿名接口限流 30/分。用户 Key 不入库。

Agent 分享 `/{locale}/agent-chat/share/<token>` 也是公开页，但强制动态。公开 URL 没有 session_id / user_id。正文现场投影，不是冻在库里的快照。工具输出、推理、附件、密钥不进文档。

MCP 说明 `/zh/mcp`。文档站独立 `docs.aicodewith.ai`，Payload 只当 headless 源。先发 CMS 再发文档站。

只主站 host 加载 PostHog。OEM 不串。

## 登录后

账户、密钥、用量、充值、发票、返佣、定价、Studio、Agent Chat。企业子账号拨款一次只转一种钱包。

运营后台另一套域名和角色。support 看不到访问组。内容风控只给 admin。写生产走 JSON，不给 Harness 再做一份侧栏插件。

## Agent / Studio

UI 在 dashboard。运行时在 Cloudflare Worker。浏览器不直连 MCP。Studio purpose 过滤工具，不暴露 `prepare_upload`。

设备连接器公网只有兑换和 WebSocket。配对、批准、撤销走登录态。浏览器带 Origin 或带 query 一律 403。

## zeus

飞书要 @。网页 Harness 不能往飞书会话里回。记忆只读短索引。运营确认卡和后来的 coding-gates 是同一条原则：动余额、并发、Key 之前必须有人点头。
