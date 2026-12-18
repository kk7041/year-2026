下划线旧仓不是现网。看见 `aicodewith_agent`，先停。不要把它读成今天的 Agent Chat。

仓：`aicodewith-team/aicodewith_agent`（私有）。Python。这一年 6 次 commit、0 个 PR。

它干什么。早期 Agent 试手。Python。没有做成现网路径。真正上线的是 Cloudflare Worker 仓 `aicodewith-agent`：Durable Object 记住一场对话，容器里跑文件系统。UI 在 dashboard，手在 Worker。

为什么还留这一栏。名字太像。本机旧目录、旧 clone、旧口头禅都会指向这里。混用一次，人会去 Python 仓找会话，去 Worker 仓找已经不存在的脚本。本地 `~/aicodewith-agent` 就是这个旧仓。Worker 的 clone 不在那里。

模块含义。旧仓用下划线。现网仓用连字符。日志 LogStore 也叫 `aicodewith_agent`，那是 SLS 名字，不是这个 Git 仓。查会话去美西那份日志，不要来翻这份 Python。

感性逻辑。一年 0 个 PR，就是在说：别再往这里合。现网路径已经换手。
