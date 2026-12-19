# 快速上手与使用规范

在各前端与文档项目中引入统一模型图标，请直接使用 `aicodewith-team/aicodewith-model-icon` 发布的 npm 包。

## 1. 安装与分类

```bash
npm install @aicodewith/model-icon
```

包内包含 93 个品牌的透明 SVG 与 React 组件，按以下四类组织，便于目录页快速筛选：

- **Maker**：模型研发厂商
- **Provider**：模型渠道商
- **Agent**：具备执行能力的 Agent 层
- **Others**：其他需要识别的品牌

## 2. 使用原则

- **禁止多处复制**：定价页、Studio、画廊和 MCP 列表统一从 `@aicodewith/model-icon` 引入，不要在 dashboard 或文档站里再复制一份 SVG。
- **禁止临时字母头像**：缺图标时不要在业务页面写死字母头像兜底，统一在图标包层面维护，保证四处视觉一致。

## 3. 版权与修改提示

- 本包 Fork 自 `ZenMux/zenmux-icons`（MIT 协议），已去掉 ZenMux 自有品牌图标。
- 品牌画作版权仍归原作者所有：MIT 许可只覆盖图标包的软件部分，不授予任何商标权，修改颜色或描边前请先确认对应品牌的品牌规范，勿将他人商标重绘为自有资产。
