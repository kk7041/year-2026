# year-2026

TBug 个人 2026 年终页。静态站，数据烘焙在 `data.json`。

- 数字必须来自 GitHub GraphQL `contributionsCollection`（本人 token，含私有仓计数）。不要手改 `totals`。
- 刷新数据后跑 `python3 check.py`。日历天数之和、按月、按星期必须等于 `totals.contributions`。
- 页面是文档站，不是 Wrapped。左侧一级一个项目，该组第一篇必须是「项目概览」，第二篇是「快速开始」。
- 导航在 `content/wiki.json`，正文在 `content/*.md`。改完跑 `python3 check.py`。
- 私有仓只写组织/仓名和计数，不贴源码、密钥、内部接口。
