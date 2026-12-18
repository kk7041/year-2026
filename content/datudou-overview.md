大土豆也不是用户产品。和浩用同一思路：Agent 要伸手，先读说明书。

人看不见这个仓。看见的是 Agent 按说明书做出来的页。

它干什么。

给 Agent 的技能集。可复用的步骤，不是独立站。描述里写过第一刀：工具集成 SEO 引流页。人要的是那张能被搜到的页。Agent 要的是怎么把工具接到那张页上，而不把内网步骤写进公开文案。

仓：`aicodewith-team/aicodewith-datudou-skill`（私有）。TypeScript。这一年 3 次 commit、1 个 PR。

为什么单独一栏。

浩用是 Python。大土豆是 TypeScript。外部系统不同，说明书不能混装。混装一次，Agent 会拿错手。拿错手，就会对着错误的环境打真实数据，或者把 SEO 页写成后台步骤。

提交很少，是因为说明书不该每周改口径。改多了，Agent 会用旧手去够新口。少不是闲着，是口径要稳。

模块是什么意思。

skill 进 Agent 技能目录，不进用户控制台，不进客服后台。仓名带 `aicodewith-`，不要读成 Agent Chat 的 Worker。Worker 是 `aicodewith-agent`。旧 Python 仓是 `aicodewith_agent`。日志名也叫 `aicodewith_agent`。四个名字里，只有连字符那份是现网手。

第一刀是工具集成 SEO 引流页。这不是再做一份 dashboard。dashboard 是人碰到的面。这里是手碰到外部系统时要读的步骤。密钥不进这个仓。

人以为发生了什么。

人以为仓名带 aicodewith 就是 Agent Chat。Agent Chat 的手在 Worker。这里只是一份说明书。

人以为 3 次 commit 就是半成品。说明书不该每周改。改多了，手会用旧步骤去够新口。

人以为 SEO 引流页是独立站。独立站会变成又一份产品面。这里只要可复用的步骤，让 Agent 能做出那张页。

感性逻辑。提交很少，是因为说明书不该每周改口径。手要稳，先让用法稳。
