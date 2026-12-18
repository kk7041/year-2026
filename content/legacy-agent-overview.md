下划线旧仓不是现网。看见 `aicodewith_agent`，先停。不要把它读成今天的 Agent Chat。

名字太像。本机旧目录、旧 clone、旧口头禅都会指向这里。混用一次，人会去 Python 仓找会话，去 Worker 仓找已经不存在的脚本。

它干什么。

早期 Agent 试手。Python。没有做成现网路径。真正上线的是 Cloudflare Worker 仓 `aicodewith-agent`：Durable Object 记住一场对话，容器里跑文件系统。UI 在 dashboard，手在 Worker。账本仍在网关。Worker 不过钱。

仓：`aicodewith-team/aicodewith_agent`（私有）。Python。这一年 6 次 commit、0 个 PR。本地 `~/aicodewith-agent` 就是这个旧仓。Worker 的 clone 不在那里。

为什么还留这一栏。

三个名字撞在一起。旧 Git 仓用下划线。现网仓用连字符。日志 LogStore 也叫 `aicodewith_agent`，那是 SLS 名字，不是这个 Git 仓。查会话去美西那份日志，不要来翻这份 Python。

十二月删掉进程内 cibot。开 Agent PR 不再自动审查、合 main、发 Worker。那件事发生在 zeus 和现网 Worker 上，不发生在这份旧 Python。不要把 cibot 的故事写进这个仓。也不要在这里重建 cibot。

模块是什么意思。

旧仓用下划线。现网仓用连字符。SLS 用下划线当日志名。三个不是同一个东西。

现网路径：浏览器连 Worker，不是连这份 Python。会话在 Durable Object 自己的 SQLite，不写网站 Postgres。发版 `scripts/deploy-api.sh`，不要 wrangler。合 main 不等于 Worker 已发。

这份仓没有做成那条路。一年 0 个 PR，就是在说：别再往这里合。

人以为发生了什么。

人以为 `aicodewith_agent` 就是 Agent Chat。Agent Chat 是连字符那份 Worker。下划线这份是试手。日志也叫这个名字，那是查会话的口，不是这份代码。

人以为本地 `~/aicodewith-agent` 就是现网仓。那是旧 clone。Worker 的 clone 不在那里。进错目录，会去 Python 里找 Durable Object。

人以为还可以往这里合。一年 0 个 PR。现网路径已经换手。

感性逻辑。一年 0 个 PR，就是在说：别再往这里合。看见下划线，先停。
