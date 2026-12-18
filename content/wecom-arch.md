## 总图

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

难点是平台门和 TCC，不是 sqlite。

## 两张面

鉴权面：全量工具，Bearer。给自己的 agent。

公开面：14 个只读工具，无 token，路径带不可猜前缀。不要把写操作放上去。

不要把解密库 rsync 进 VPS。Mac 上行太慢，全量要几十分钟还断。只保留 MCP 直连本机库，经 cloudflared 给远端。
