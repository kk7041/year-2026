# 栈与数字

这张表最重要的作用是把名字和边界对清楚：它是一份给 Agent 读的 TypeScript 技能说明书，既不是面向用户的独立站，也不是现网 Agent Chat 运行时。

| 项 | 说明 |
| --- | --- |
| 仓库 | `aicodewith-team/aicodewith-datudou-skill` |
| 可见性 | 私有 |
| 语言 | TypeScript |
| 定位 | Agent Skill，面向大土豆的可复用技能集；首个技能为工具集成 SEO 引流页 |
| 2026 commit | 3 |
| 2026 PR | 1 |

## 边界与关联仓库

- **同类技能仓**：`haoyong-skill`（Python）。两者同为 Agent 技能说明书，按外部系统与语言栈分开维护。
- **易混区分**：现网 Agent Chat 在 `aicodewith-agent` Worker，已停用的旧 Python 仓是 `aicodewith_agent`，美西 SLS 日志名同样叫 `aicodewith_agent`，均与本仓不同。
- **界面隔离**：不要将本仓的技能步骤写入 `dashboard` 侧栏。
