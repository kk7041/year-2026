# 栈与数字

这个仓库的提交量不大，但它解决的问题非常明确：控制台是给人点按钮用的，而 `haoyong-skill` 是给 Agent 读的外部系统操作说明书。

| 项 | 说明 |
| --- | --- |
| 仓库 | `aicodewith-team/haoyong-skill` |
| 可见性 | 私有 |
| 语言 | Python |
| 定位 | Agent Skill，提供面向浩用外部系统的公开接口调用步骤与约束 |
| 2026 commit | 12 |
| 2026 PR | 6 |

## 边界与周边仓库

- **同类技能仓**：`aicodewith-datudou-skill`（TypeScript）。两者采用相同的「Agent 说明书」模式，但面向不同外部系统、使用不同语言栈，因此分仓维护、互不混装。
- **执行运行时**：`aicodewith-agent` Worker 是 Agent 真正执行动作的「手」，`haoyong-skill` 只是这只手调用浩用时遵循的规程。
- **产品界面**：不要将本仓的内部调用步骤写进 `dashboard` 侧栏，也不要把密钥带入仓库。
