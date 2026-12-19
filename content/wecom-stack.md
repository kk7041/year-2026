远端要查企微，源站必须还是那台已登录的 Mac。这一年的提交还没来得及堆数字，主要把隧道和两张面搭了起来。

两张面是有意隔离的：鉴权面给自己的 agent，公开面给同事（只读、路径不可猜），共用同一条 `cloudflared` 隧道。不走 rsync，合盖会睡（公开面和 SSH 一起断），launchd 需本机 SSH 绕 TCC，查询快照最长滞后十分钟。

| 项目 | 说明 |
| --- | --- |
| 仓 | `kk7041/wecom-agent-mcp` |
| 语言 | Python |
| 传输 | Streamable HTTP + `cloudflared` |
| 鉴权面 | `wecom-mcp.tbug.cc` |
| SSH | `mac-ssh.tbug.cc` |
| 内核 | vendor `wecom-agent` |
| 公开面 | 14 个只读工具（无 token，路径不可猜） |
| 禁忌 | 不要 rsync 解密库进 VPS |
