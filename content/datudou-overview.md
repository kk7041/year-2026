# 项目概览

`aicodewith-team/aicodewith-datudou-skill` 与浩用 skill 一脉相承：它同样不是面向最终用户的独立产品或网站，而是给 Agent 读的**可复用技能集（Agent Skills）**。用户看不见这个仓库，真正呈现在用户面前的，是 Agent 读完说明书后按规范搭建出来的页面。

仓库为私有 TypeScript 项目，2026 年累计 3 次 commit、1 个 PR。它切下的第一刀非常具体——**工具集成 SEO 引流页**：用户需要一张能被搜索引擎抓到、能承接流量的公开页，而 Agent 需要一套清晰步骤，知道怎么把工具接到这张页上，同时不把任何内部流程泄露进公开文案。

## 为什么要单独建一栏

1. **不同外部系统与语言栈不能混装**：浩用 skill（`haoyong-skill`）是 Python，大土豆 skill（`aicodewith-datudou-skill`）是 TypeScript。如果把两套外部系统的操作手册塞进同一个包里，Agent 在执行时很容易拿错工具，轻则把 SEO 引流页写成内部操作步骤，重则对着错误的环境打真实数据。
2. **提交少是为了口径稳**：很多人看到一年只有 3 次 commit 会以为是半成品。但对 Agent 技能说明书来说，高频改口径反而是灾难——手册一周变三次，Agent 就会拿着旧步骤去够新接口。提交克制，恰恰说明接口规范与生成口径已经收稳。

## 模块边界与「四个易混名字」

`aicodewith-datudou-skill` 只进 Agent 的技能目录，不进用户控制台，也不进客服后台，且严禁在仓内保存任何密钥。因为仓库名带有 `aicodewith-` 前缀，团队里最容易把它和另外三个名字搞混，排查或接入前务必分清：

- **`aicodewith-datudou-skill`**（本仓）：大土豆 Agent 技能说明书，首批覆盖工具集成 SEO 引流页。
- **`aicodewith-agent`**（连字符）：现网正在跑的 Agent Chat Cloudflare Worker，是真正执行对话与工具调用的「手」。
- **`aicodewith_agent`**（下划线）：早期 Python 试手旧仓，已停用，不是现网路径。
- **SLS `aicodewith_agent`**：阿里云美西日志服务的 LogStore 名称，用来查会话和工具日志，不是代码仓库。

## 常见误区

- **以为仓名带 `aicodewith` 就是 Agent Chat 后端**：Agent Chat 的执行层在 `aicodewith-agent` Worker，本仓只是一份技能说明书。
- **以为 SEO 引流页意味着再造一个独立站**：独立站会演变成又一套需要长期维护的产品控制台；本仓只沉淀可复用的标准步骤，让 Agent 能稳定产出符合规范的引流页。
- **以为 3 次 commit 代表项目搁置**：技能手册追求的是长期稳定可复用，让手稳的前提是先让用法稳下来。
