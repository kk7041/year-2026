# TBug · 2026

文档站。左侧一级是 2026 年参与过的项目，每个项目的二级从「项目概览」开始，然后是「快速开始」。

站点：https://kk7041.github.io/year-2026/

形态参考 [Pi Agent Desktop wiki](https://chasen-liao.github.io/pi-agent-desktop/wiki/#/1-xiang-mu-gai-lan)。不是 Spotify Wrapped。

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
