# 文档站技术栈与架构清单（aicodewith_docs_studio）

## 架构设计原则

`aicodewith-team/aicodewith_docs_studio` 采用前端独立部署架构，核心目标是在文档站出现异常时，确保控制台的充值等核心业务依然能够正常运转。

由于内容源位于 CMS、展示面位于本仓库，一旦预渲染请求打满 CMS 连接，用户端会直接看到文档站返回 500，而不仅是编辑后台卡顿。因此，SSG 预渲染环节必须严格执行限流策略。

## 核心技术参数

| 项目 | 说明 |
| --- | --- |
| 代码仓库 | `aicodewith-team/aicodewith_docs_studio`（私有） |
| 开发语言 | TypeScript |
| 应用形态 | 独立 SSG（静态站点生成） |
| 现网域名 | `docs.aicodewith.ai` |
| 内容源 | Payload CMS（对应仓库：`aicodewith_cms`） |
| 支持语言（locale） | 仅 `zh` / `en` |
| 图片资源域 | `assets.aicodewith.ai` |
| SSG 策略 | 必须限流，否则预渲染易触发 500 |
| 顶栏导航 | 开发者指南 |
| 侧栏导航 | 公开接口、模型调用 |
| 2026 年提交数（commit） | 31 |
| 2026 年合并请求（PR） | 15 |

## 边界约束

- 严禁与 `mergio-mintlify` 混写。
- 严禁将 CMS 后台当作文档站使用或宣传。
- 严禁接入俄语包（俄语产品线归属 ApiRuna）。
