前端独立，是为了文档坏的时候控制台还能充值。

源在 CMS。面在这个仓。预渲染打满源，人看见的是文档站 500，不是编辑后台卡顿。所以 SSG 必须限流。

| | |
| --- | --- |
| 仓 | `aicodewith-team/aicodewith_docs_studio` |
| 语言 | TypeScript |
| 形态 | 独立 SSG |
| 现网 | `docs.aicodewith.ai` |
| 源 | Payload。仓是 `aicodewith_cms` |
| locale | 只有 zh / en |
| 图片 | `assets.aicodewith.ai` |
| SSG | 必须限流，否则预渲染 500 |
| 顶栏 | 开发者指南 |
| 侧栏 | 公开接口、模型调用 |
| 2026 commit | 31 |
| 2026 PR | 15 |

不要和 `mergio-mintlify` 混写。不要把 CMS 后台当成文档站。不要接俄语包。
