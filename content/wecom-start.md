前置：一台登录着企微桌面端的 Mac。没有登录着的桌面，解密没有源。

先把 vendor 内核装到本机，选当前登录账号解密。再起 HTTP MCP、只读公开面、cloudflared。远端打 `wecom-mcp.tbug.cc` 上的 `wecom_*` 工具。公开只读面是另一个 host。SSH 是 `mac-ssh.tbug.cc`。一条隧道，四个 ingress，不要新建第二条去加桌面。

合盖会睡。隧道断了，公开面和 SSH 一起没。查询是快照，最长滞后十分钟。人问「刚发的消息呢」，先看刷新，再看合盖。

不要 rsync 解密库进 VPS。不要让 launchd 直接跑解密脚本。TCC 读不到容器目录，会报成功、出零条。刷新走本机 ssh 绕一层。
