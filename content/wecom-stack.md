远端要查企微，源站必须还是那台已登录的 Mac。数字不在这张表里，因为这一年的提交还没来得及堆。堆的是隧道和两张面。

两张面是故意的。鉴权面给自己的 agent。公开面给同事，只读，路径不可猜。cloudflared 是同一条隧道。合盖会睡，公开面和 SSH 一起断。不要 rsync。

| | |
| --- | --- |
| 仓 | `kk7041/wecom-agent-mcp` |
| 语言 | Python |
| 传输 | Streamable HTTP + cloudflared |
| 鉴权面 | `wecom-mcp.tbug.cc` |
| SSH | `mac-ssh.tbug.cc` |
| 内核 | vendor `wecom-agent` |
| 公开面 | 14 个只读工具。无 token，路径不可猜 |
| 不要 | rsync 解密库进 VPS |

合盖会睡。公开面和 SSH 一起断。launchd 直接解密会静默零条，要本机 ssh 绕 TCC。查询是快照，最长滞后十分钟。
