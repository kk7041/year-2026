给 Agent 用的说明书，不是独立站。和浩用 skill 一样：人碰不到这个产品面，Agent 要伸手才读。

仓：`aicodewith-team/aicodewith-datudou-skill`（私有）。TypeScript。3 次 commit，1 个 PR。提交很少，因为范围就是一份手的用法。第一刀是工具集成 SEO 引流页。人看见的是那张页。仓里写的是怎么接到那张页上。

不要把它做成控制台、做成 MCP Worker、做成 CRM。不要和 `aicodewith-agent` Worker 搞混。不要和下划线旧仓 `aicodewith_agent` 搞混。不要和 SLS 日志名搞混。

浩用是 Python。大土豆是 TypeScript。外部系统不同，说明书不能混装。混装一次，Agent 会拿错手。

装进技能目录。不要把密钥写进仓。不要让 Agent 猜接口。猜一次，就会对着错误的环境打真实数据。

人以为仓名带 aicodewith 就是 Agent Chat。Agent Chat 的手在 Worker。这里只是一份说明书。人以为 SEO 引流页是独立站。这里只要可复用的步骤，让 Agent 能做出那张页。

学到的：说明书不该每周改口径。改多了，手会用旧步骤去够新口。
