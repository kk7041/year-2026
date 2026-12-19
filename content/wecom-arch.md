远端要查企微，源站必须还是那台已登录的 Mac。把库搬到 VPS 看起来像架构，实际上只是把聊天记录备份到另一台机器上，而且经常传不完。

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

1. **缺少远程传输**：上游只有 stdio，远端连不上，所以补了 Streamable HTTP。
2. **平台门限制**：Linux 上内核会直接退出（虽然查询本身只是读 sqlite，但伪装平台也替代不了“库还在这台 Mac 上”）。曾经想过 rsync，但 Mac 上行太慢、全量要几十分钟还断，方案已放弃。
3. **域名校验 421**：经域名访问会触发 421，需要放行允许的 host。
4. **macOS TCC 拦截**：launchd 直接解密会撞 TCC，看似成功实则静默返回零条，必须走本机 SSH 绕一层，让拥有全盘访问权限的 `sshd` 会话去读容器目录。

## 两张面与一条隧道

- **鉴权面**：全量工具 + Bearer token，走 `wecom-mcp.tbug.cc`，给自己的 agent 用。
- **公开面**：14 个只读工具，无 token，路径带不可猜前缀。绝对不要放写操作，能读本机任意路径的工具也必须摘掉，否则拿到 URL 的人可以顺着路径读本机钥匙。

不把解密库 rsync 进 VPS，只保留 MCP 直连本机库。一条 `cloudflared` 隧道负责四个 ingress：鉴权 MCP、公开只读、SSH `mac-ssh.tbug.cc`、桌面，不要新建第二条隧道去加桌面。

## 为什么合盖会变成故障

合盖会让 Mac 休眠，公开面和 SSH 一起断开——这就是为什么“zeus 连不上企微”经常不是钥匙坏了，而是笔记本盖上了。查询本身是快照，最长滞后十分钟；遇到“刚发的消息呢”，先看刷新，再看合盖。
