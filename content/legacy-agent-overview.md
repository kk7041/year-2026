# 项目概览

看到带下划线的 `aicodewith_agent`，先停一下——**这个仓库不是现网正在运行的 Agent Chat**。

`aicodewith-team/aicodewith_agent`（私有，Python）是早期做 Agent 方向时的试手仓库，2026 年只有 6 次 commit、0 个 PR，早已退出主线。真正上线承接用户对话的，是带连字符的 Cloudflare Worker 仓库 `aicodewith-agent`。

## 为什么还要专门留这一栏

因为现实里有**三个极其相似的名字**撞在一起，再加上一个容易误导人的本地目录。如果不在这里把它们摊开写清楚，新人甚至老成员都很容易找错仓库、看错日志：

1. **`aicodewith-team/aicodewith_agent`（下划线 Git 仓，本仓）**：早期 Python 试手代码，已停用，不跑现网流量，全年 0 个 PR。
2. **`aicodewith-team/aicodewith-agent`（连字符 Git 仓）**：真正的现网 Agent Chat 后端，跑在 Cloudflare Worker 上。用 Durable Object 记住每一场对话，用容器提供隔离文件系统；界面在 `dashboard`，执行的手在 Worker，账本留在网关，Worker 不过钱。
3. **SLS `aicodewith_agent`（阿里云日志库名）**：阿里云美西 SLS 的 LogStore 名字恰好也带下划线，用来查现网 Agent Chat 和 MCP 的运行日志。它只是日志库名字，和这个 Python 仓库没有任何代码关系。
4. **本机旧目录 `~/aicodewith-agent`**：历史遗留的本地 clone 目录名虽然是连字符，但里面装的恰恰是这个旧 Python 仓，并不是现网 Worker 的代码。进错目录，就会在 Python 文件里到处找不存在的 Durable Object。

## 现网真正怎么跑，以及不要安错的故事

- **现网路径已彻底换手**：浏览器直连 `aicodewith-agent` Worker，对话历史存在 Durable Object 自带的 SQLite 里，不写网站 Postgres。发版统一走 `scripts/deploy-api.sh`，不要裸跑 `wrangler`；代码合入 `main` 也不等于 Worker 已经上线。
- **十二月删除进程内 cibot 与本仓无关**：今年十二月我们删掉了会自动审查、自动合 `main` 并顺手发 Worker 的进程内 cibot，把发版决定权交回人手里。这件事发生在 zeus 和现网 Worker 上，和这个旧 Python 仓库没有关系——不要把 cibot 的演进记在本仓头上，更不要在这里重建进程内 cibot。

## 常见误区

- **以为 `aicodewith_agent` 就是现网 Agent Chat**：现网是连字符 `aicodewith-agent` Worker；下划线一个是停用的 Python 旧仓，一个是美西 SLS 日志名。
- **以为本机 `~/aicodewith-agent` 就是现网代码**：那是旧 clone，改那里不会对现网产生任何效果。
- **以为还能继续往这个仓库提 PR**：一整年 0 个 PR 就是最清楚的信号——这条试手路线已经停了，别再往里合代码。
