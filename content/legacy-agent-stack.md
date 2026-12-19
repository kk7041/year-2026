# 栈与数字

这里的数字本身就是一个停用路标：全年 0 个 PR 不是漏记，而是明确告诉你这条旧路已经收尾，不要再往里合代码。

| 项 | 说明 |
| --- | --- |
| 仓库 | `aicodewith-team/aicodewith_agent` |
| 可见性 | 私有 |
| 语言 | Python |
| 定位 | 下划线旧仓，早期 Agent 试手，非现网路径 |
| 现网去向 | 已切换至连字符 Cloudflare Worker 仓 `aicodewith-agent` |
| 同名日志 | 阿里云美西 SLS `aicodewith_agent` 是日志库名，非本代码仓 |
| 2026 commit | 6 |
| 2026 PR | 0 |

## 速查对照：别把这三个搞混

- **`aicodewith_agent`（下划线 Git 仓）**：本仓，停用的早期 Python 试手。本机旧目录 `~/aicodewith-agent` 指向这里。
- **`aicodewith-agent`（连字符 Git 仓）**：现网 Agent Chat，跑在 Cloudflare Worker + Durable Object 上，发版走 `scripts/deploy-api.sh`。
- **SLS `aicodewith_agent`**：美西日志服务 LogStore，用于排查现网会话与 MCP 工具调用。

不要在这个旧仓里寻找 Durable Object，也不要在这里重建进程内 cibot。
