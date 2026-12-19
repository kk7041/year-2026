把操作说明书单独拆成仓库 `kk7041/my_skills`，是为了不被产品发版和密钥管理拖着走。这一年提交很少，是因为工作流口径不该每周乱改——改得太勤，下一场会话就会用旧“手”去够新接口。

两份 skill 分别管住不同的“手”：`design-system-theming` 约束公开页面的视觉与结构，`aicodewith-image-generation` 约束生图调用。Havliand、Hermes 和 zeus 都拷贝同一份规范，仓库本身不存任何真实密钥。

| 项目 | 说明 |
| --- | --- |
| 仓库 | `kk7041/my_skills` |
| 可见性 | 公开 |
| 形态 | Agent Skill |
| 内容 | `design-system-theming`、`aicodewith-image-generation` |
| 密钥管理 | 不进 git，生图统一走本地环境变量 |
| 2026 commit | 2 |
| 2026 PR | 0 |

不要把这套规范写进 `dashboard`，也不要写进记忆仓。手伸出去之前，先读清楚该怎么伸，不要让它自己猜。
