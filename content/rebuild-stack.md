把安装入口公开在 `kk7041/frontend-rebuild-skills`，是为了每次还原公开页都不必从头发明流程。2026 年只有 2 次提交，是因为操作说明书不该每周改口径——口径改得太勤，下一场会话就会用旧“手”去够新包。

两段式设计是有意为之：先 rebuild，再 graft；交付物必须是 React 组件，而不是 `innerHTML` dump；没有源码和 source map 时，继续读浏览器本来就会下发的包。

| 项目 | 说明 |
| --- | --- |
| 仓库 | `kk7041/frontend-rebuild-skills` |
| 可见性 | 公开 |
| 形态 | Agent Skill |
| 安装命令 | `npx skills add kk7041/frontend-rebuild-skills --all` |
| 流程 | 先 rebuild，再 graft |
| 交付物 | React 组件（绝非 innerHTML dump） |
| 2026 commit | 2 |
| 2026 PR | 0 |

粘贴进去的网页残骸点了没反应，用户只会当成产品不可用。交付能点的组件，是这条线唯一的底线。
