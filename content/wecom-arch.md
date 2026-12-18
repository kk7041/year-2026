源站必须还是那台已登录的 Mac。把库搬到 VPS，看起来像架构，其实是把聊天备份到另一台机器上，还经常传不完。

```
Mac（企微桌面已登录）
 ├─ decrypt/        读本机加密库 → 明文 sqlite
 ├─ mcp_http.py     Streamable HTTP + Bearer，全量工具
 ├─ mcp_public.py   只读公开面，无 token，路径不可猜
 └─ cloudflared     隧道 wecom-mcp.tbug.cc
                         │
                         ▼
              远端 agent 调 wecom_* 工具
```

## 原仓解决不了的四件事

只有 stdio，远端连不上，所以补 Streamable HTTP。Linux 上内核会直接退出，查询本身只是读 sqlite。经域名会 421，要放允许的 host。launchd 解密会撞 macOS TCC，本机要绕一层。

难点是平台门和 TCC，不是 sqlite。伪装平台能让 Linux 读已经解密的库。那不能代替「库还在这台 Mac 上」。曾经想过 rsync。Mac 上行太慢，全量要几十分钟还断。方案放弃。

## 两张面

鉴权面：全量工具，Bearer。给自己的 agent。走 `wecom-mcp.tbug.cc`。

公开面：14 个只读工具，无 token，路径带不可猜前缀。不要把写操作放上去。能读本机任意路径的工具必须摘掉，否则拿到 URL 的人可以顺着路径读本机钥匙。

不要把解密库 rsync 进 VPS。只保留 MCP 直连本机库，经 cloudflared 给远端。一条隧道，四个 ingress：鉴权 MCP、公开只读、SSH `mac-ssh.tbug.cc`、桌面。不要新建第二条去加桌面。

## 为什么合盖会变成故障

合盖会睡。公开面和 SSH 一起断。这就是为什么「zeus 连不上企微」经常不是钥匙坏了，是笔记本盖上了。查询是快照，最长滞后十分钟。人问「刚发的消息呢」，先看刷新，再看合盖。

人以为 launchd 报成功就是有数据。TCC 读不到容器目录，会静默零条。要本机 ssh 绕一层，sshd 会话才有全盘访问。人以为公开面可以带写工具。写工具上去，路径泄露就是本机被打开。人以为把库拷到 VPS 就能查。上行太慢，方案已经放弃。
