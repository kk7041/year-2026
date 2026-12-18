让远端 agent 查本机企业微信。人在容器里问「刚才群里怎么说的」，不必坐在那台 Mac 前面。

仓：`kk7041/wecom-agent-mcp`（私有，Python）。2026-12-02 建仓。上游 `wecom-agent` 是 stdio MCP。本仓补服务化层：HTTP、公开只读面、cloudflared。内核 vendor 在仓里。

它干什么。Mac 上解密桌面库，起鉴权 MCP 和公开只读面，经隧道给远端。鉴权面全量工具，给自己的 agent。公开面十四个只读工具，无 token，路径不可猜。不要把写操作放上去。

为什么不把库拷到 VPS。Mac 上行太慢，全量要几十分钟还断。只保留 MCP 直连本机库。合盖会睡，公开面和 SSH 一起断。zeus 连不上企微，经常不是钥匙坏了，是笔记本盖上了。

Linux 上查询本身只是读 sqlite。拦在平台门和 TCC，不是数据库。launchd 直接跑解密会静默零条。要本机 ssh 绕一层，sshd 会话才有全盘访问。
