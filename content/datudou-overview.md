大土豆也不是用户产品。和浩用同一思路：Agent 要伸手，先读说明书。

仓：`aicodewith-team/aicodewith-datudou-skill`（私有）。TypeScript。这一年 3 次 commit、1 个 PR。

它干什么。给 Agent 的技能集。可复用的步骤，不是独立站。描述里写过第一刀：工具集成 SEO 引流页。人看不见这个仓，看见的是 Agent 按说明书做出来的页。

为什么单独一栏。浩用是 Python。大土豆是 TypeScript。外部系统不同，说明书不能混装。混装一次，Agent 会拿错手。

模块含义。skill 进 Agent 技能目录，不进用户控制台，不进客服后台。仓名带 `aicodewith-`，不要读成 Agent Chat 的 Worker。Worker 是 `aicodewith-agent`。

感性逻辑。提交很少，是因为说明书不该每周改口径。改多了，Agent 会用旧手去够新口。
