Agent Chat 真正上线的是 Cloudflare Worker 仓 `aicodewith-agent`。这个旧仓 `aicodewith_agent` 6 次 commit，0 个 PR，已经不是现网路径。

下划线是旧的。连字符是现网。本地旧目录 `~/aicodewith-agent`、旧 clone、旧口头禅都会指向这里。混用一次，人会去 Python 仓找会话，去 Worker 仓找已经不存在的脚本。Worker 的 clone 不在那个目录。

日志 LogStore 也叫 `aicodewith_agent`，那是 SLS 名字，不是这个 Git 仓。查会话去美西那份日志。不要来翻这份 Python。不要把密钥写进仓。不要再往这个仓合。

十二月删掉进程内 cibot。开 Agent PR 不再自动审查、合 main、发 Worker。那件事发生在 zeus 和现网 Worker 上。不要在这份旧仓重建 cibot。发现网仍走 `scripts/deploy-api.sh`，不要 wrangler。

人以为 `aicodewith_agent` 就是 Agent Chat。Agent Chat 是连字符那份 Worker。下划线这份是试手。人以为还可以往这里合。一年 0 个 PR。现网路径已经换手。

学到的：看见下划线，先停。三个名字里，只有连字符那份是现网手。
