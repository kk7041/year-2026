# TBug · 2026

这一年我在 GitHub 上实际留下的痕迹。

不是通用 Wrapped 生成器。数据是 [kk7041](https://github.com/kk7041) 在 2026-01-01 到 2026-12-18 的贡献（含私有仓），页面把数字翻译成「学会了什么」。

## 数字

| | |
| --- | ---: |
| 贡献 | 3429 |
| Commit | 2256 |
| Pull Request | 1129 |
| Issue | 30 |
| 新建仓库 | 12 |
| 有提交的日子 | 198 / 352 |
| 最长连续 | 23 天（到 10-30） |
| 峰值日 | 12-16，121 次 |
| 第一笔 | 3-08 |

工作日远高于周末。星期三最密。

## 代码去了哪

Commit 前排：

1. `aicodewith-team/claude-code-dashboard-global` 812 · TypeScript
2. `aicodewith-team/mergio-web` 300 · TypeScript
3. `kk7041/aicodewith-zeus` 293 · JavaScript
4. `aicodewith-team/acw-support-console` 161 · TypeScript
5. `aicodewith-team/proxy_project_rust` 131 · Rust
6. `aicodewith-team/aicodewith-agent` 92 · TypeScript

组织仓是团队产品。这份年报只记我经手过的计数，不公开私有源码。

## 这一年学会了什么

- 把账户、发票、密钥和 Rust 网关计费放在同一条链路上
- Agent 要有手：Worker、Durable Object、MCP、真文件系统
- 运营点查走只读 MCP，改生产先看 diff
- 没有源码仓也能从公开包重建前端
- 企微、刘海、飞书管家把桌面接进工作流
- 教训写成下一场能执行的规则，记忆从 git 迁到 D1

## 本地看

任何静态服务器即可：

```bash
python3 -m http.server 4173
```

打开 `http://127.0.0.1:4173/`。

GitHub Pages：`https://kk7041.github.io/year-2026/`

## 数据

`data.json` 来自 GitHub GraphQL `contributionsCollection`（authenticated，含 restricted / 私有仓计数）。刷新时用本人 token 再拉一遍，不要把 token 写进仓库。
