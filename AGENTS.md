# year-2026

TBug 个人 2026 年终页。静态站，数据烘焙在 `data.json`。

- 数字必须来自 GitHub GraphQL `contributionsCollection`（本人 token，含私有仓计数）。不要手改 `totals`。
- 刷新数据后跑 `python3 check.py`。日历天数之和、按月、按星期必须等于 `totals.contributions`。
- 私有仓只写组织/仓名和计数，不贴源码、密钥、内部接口。
- 页面文案写「学会了什么」，不要做成通用 username Wrapped 生成器。
