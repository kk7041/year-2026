## 总图

```
Mac（企微桌面已登录）
 ├─ decrypt/        读本机加密库 → 明文 sqlite（约 10 分钟刷新）
 ├─ mcp_http.py     Streamable HTTP + Bearer，全量工具
 ├─ mcp_public.py   只读公开面，无 token，路径不可猜
 └─ cloudflared     隧道到公开域名
                         │
                         ▼
              远端 agent（VPS / 容器）调 wecom_* 工具
```

## 原仓解决不了的四件事

| 问题 | 现象 | 做法 |
| --- | --- | --- |
| 只有 stdio | 远端连不上 | Streamable HTTP + Bearer |
| 平台门 | Linux 上 `server.py` 直接退出 | 查询本身只是读 sqlite。伪装 `platform.system` 或把解密库拷到 Linux |
| DNS rebinding | 经域名访问 421 | `TransportSecuritySettings.allowed_hosts` |
| macOS TCC | launchd 解密出 0 条还报成功 | launchd 用 `ssh user@127.0.0.1` 绕一层 |

## 两张面

- 鉴权面：全量工具，Bearer。给自己的 agent
- 公开面：14 个只读工具，无 token，路径带不可猜前缀。不要把写操作放上去

解密是纯 Python，Linux 上同样能解。难点是平台门和 TCC，不是 sqlite。

不要把解密库 rsync 进 VPS。Mac 上行太慢，全量要几十分钟还断。只保留 MCP 直连本机库，经 Cloudflare 隧道给远端 agent。
