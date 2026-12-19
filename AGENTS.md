# year-2026

TBug 个人 2026 年终页。静态站，数据烘焙在 `data.json`。

- 数字必须来自 GitHub GraphQL `contributionsCollection`（本人 token，含私有仓计数）。不要手改 `totals`。
- 刷新数据后跑 `python3 check.py`。日历天数之和、按月、按星期必须等于 `totals.contributions`。
- 页面是文档站。写作跟第一版落地页：一句总判断、学会了什么、阶段时间线。左侧一级一个项目，该组第一篇必须是「项目概览」。中文要让聪明人读得懂：先说人碰到什么、为什么要做，再给模块名。不要电报体、不要内部黑话连环拳。用户说中文读不懂、交给 Gemini 时，按栏开 Gemini 4 Neon 子智能体重写，不要自己用 Grok 硬改。用户说写完给 Opus 5.5 看、再让对应 Gemini 改、循环 N 轮 = 按栏开 Opus 审稿只出必须改，对应 Gemini 只改必须改，最后一轮推 Pages。
- 数字页要有日历、按月条、星期。数据仍来自 `data.json`，不要手改 totals。
- 团队仓：一栏一个 `aicodewith-team/*` 仓库，二级「项目概览 / 快速开始 / 栈与数字」。每页写干什么、为什么这么做、每个模块的含义和功能、人以为发生了什么。不要只剩仓名片或职责表。
- 个人仓：二级再加「架构」，写自己的设计，不贴密钥、内部 URL、聊天 ID。同样要写为什么，不要只贴总图。
- 导航在 `content/wiki.json`，正文在 `content/*.md`。改完跑 `python3 check.py`。
- `check.py` 会核对每个团队仓和每个 `kk7041/*` 仓名都出现在正文里。
- 「基础设施」栏写 Cloudflare / R2 / Worker / SLS / Dokploy / 机器 / SSH / 隧道 / Mac / 数据库 / Redis。写成业务故事：为什么改、改完人少等了什么、账本少错了什么。不要只剩职责表。不写账号 ID、token、内网 IP、连接串、私钥、聊天 ID。
- 「产品」栏写 UI / UX / 产品逻辑 / 目录 / 人碰到的面。规则来自用户原话和 evolution，不编审美。参数读 `ai_models`，Agent 向上兼容网关。不写密钥、订单号、聊天 ID。
- 「这一年」在数字后面写时间线：三月之后每个月那批 GitHub 更新是为了啥。标题来自 authenticated GraphQL PR，写成主题，不堆 SHA，不贴密钥。
- 快速开始和月报不要写成清单或仓名片。开始页用已有事实写「人以为发生了什么」；月报先写那个月为什么存在，再写仓里发生的事。不要发明新产品事实，也不要写「不是 Wrapped」。
- HappyMoMo 桌面要写成「人已经坐在电脑前」。脸 / 手 / 绳子三份仓，旅程图和架构图用 zeus-diagrams 出，SVG 放 `figures/`，正文用图不要只剩小标题清单。
- zeus 不能只讲故事。架构写三种入口、Pi 内核、MCP deferred；「转发 / 自动路由」写 `model-route`、免 token 代理、两套重试；网页壳写两栏插件和 worktree GC；对话处理写 receive / latest-wins / 气泡 / 卡片 / `zeus_sessions`；进化文档写 MEMORY 索引、topics 正文、evolution 规则、D1 锁；运行时写两套日程和发版 snapshot。图走 zeus-diagrams，SVG 进 `figures/`。不写密钥、聊天 ID、库连接串。
