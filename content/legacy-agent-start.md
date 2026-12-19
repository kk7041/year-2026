# 快速开始

这一页不是教你如何启动 `aicodewith-team/aicodewith_agent`，而是帮你**避开三个撞名陷阱**，第一时间找到真正的现网代码和日志。

## 1. 先核对你要找的到底是谁

- **要改现网 Agent Chat 功能或修 Bug** → 去连字符仓库 `aicodewith-team/aicodewith-agent`（Cloudflare Worker + Durable Object）。不要在 `aicodewith_agent`（下划线，Python，6 次 commit / 0 个 PR）里改代码，也不要再往这个旧仓提 PR 或合并。
- **要查现网会话或工具报错日志** → 去阿里云美西 SLS 的 `aicodewith_agent` LogStore。它只是名字撞了下划线，查日志不要来翻这个 Python 仓库。
- **在本机切目录开发** → 先用 `git remote -v` 核对远端地址。本机历史目录 `~/aicodewith-agent` 实际指向的是这个旧 Python 仓，不是现网 Worker 的 clone。

## 2. 现网发版与历史变更边界

- **不要在这里重建进程内 cibot**：十二月删掉自动审查、自动合 `main` 和自动发 Worker 的进程内 cibot，发生在 zeus 与现网 Worker 上，和本仓无关。
- **现网发版纪律在 `aicodewith-agent`**：发布现网 Worker 统一走 `scripts/deploy-api.sh`，不要直接跑 `wrangler`；且合入 `main` 不等于 Worker 已上线。
- **严禁密钥入仓**：无论旧仓还是现网仓，都不允许把密钥或凭据写进 Git。

## 3. 一条长期经验

看见下划线 `aicodewith_agent`，先停三秒核对上下文：三个同名或近名对象里，只有连字符 `aicodewith-agent` 是现网正在干活的那只手。
