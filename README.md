# TBug · 2026

文档站。写作跟第一版：这一年把 API 中转站做成了能自己干活的系统。左侧一级是项目。

- 团队仓：一栏一个仓库。二级是「项目概览」「快速开始」「栈与数字」。每页写干什么、为什么这么做、模块含义，不要只剩仓名片。
- 个人仓：同样从「项目概览」起，再加一页「架构」。架构写自己的设计，不贴密钥。
- 这一年：数字之后是时间线。三月起每个月那批更新是为了啥。
- 产品：UI、UX、产品逻辑、目录。参数读库，不写死 TypeScript。
- 基础设施：Cloudflare、R2、Worker、SLS、Dokploy、机器、SSH、隧道、Mac、数据库、Redis。写成为什么改、改完得到什么，连回产品。不写密钥和内网地址。

站点：https://kk7041.github.io/year-2026/

形态参考 [Pi Agent Desktop wiki](https://chasen-liao.github.io/pi-agent-desktop/wiki/#/1-xiang-mu-gai-lan)。壳层：顶栏搜目录（`/`）、侧栏分组可折叠（sessionStorage）、窄屏抽屉。

## 本地看

```bash
python3 -m http.server 4173
```

打开 `http://127.0.0.1:4173/`。

## 校验

```bash
python3 check.py
```

`data.json` 来自 GitHub GraphQL（含私有仓计数）。私有仓只写仓名和数字。
