`aicodewith-team/mergio-mintlify` 是 Mergio 的独立文档仓库。维护这份文档时，最重要的是守住产品边界与发布克制。

### 维护指南

- **找对修改入口**：需要更新 Mergio 的使用说明或订阅帮助，直接改这个仓库；如果是修改 AICodeWith 的开发者指南，请前往 `aicodewith_cms` 和主站文档站（`docs.aicodewith.ai`），不要把两套帮助中心混为一谈。
- **只吃原生 MDX**：仓库由 Mintlify 直接读取 MDX 渲染页面。这里没有 Payload 集合，也没有 `payload_cms` 接口——不要把 CMS 的 upsert API 打到本仓，也不要让主站文档的 SSG 流程来构建 Mergio 的文档源。
- **克制更新，不超前承诺**：2026 年的研发重心在 `mergio-web`，文档提交少是有意为之，并非漏写。内容只跟进产品和账本已经确认的能力（注册需 onboarding、订阅入账幂等、流式断开结算），避免把帮助中心写成另一张脱离实现的“空头支票”。
