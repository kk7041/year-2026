远端要查企微，源站必须还是那台已登录的 Mac。

| | |
| --- | --- |
| 仓 | `kk7041/wecom-agent-mcp` |
| 语言 | Python |
| 传输 | Streamable HTTP + cloudflared |
| 鉴权面 | `wecom-mcp.tbug.cc` |
| 内核 | vendor `wecom-agent` |
| 不要 | rsync 解密库进 VPS |

合盖会睡。公开面和 SSH 一起断。launchd 直接解密会静默零条，要本机 ssh 绕 TCC。
