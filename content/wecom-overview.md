远端容器里的 agent 想查企业微信（比如问一句“刚才群里怎么说的”），人不必坐在那台 Mac 前面——但源站必须还是那台已登录企微桌面端的 Mac，容器和 VPS 都解不开那份本地加密库。

仓库信息：`kk7041/wecom-agent-mcp`（私有，Python），建仓于 2026-12-02。上游 `wecom-agent` 只是一个 stdio MCP，本仓把它做成了可远程调用的服务化层（HTTP MCP、公开只读面、`cloudflared` 隧道），并将上游内核 vendor 进仓库。

## 它干什么

在 Mac 上解密企微桌面库后，通过同一条 `cloudflared` 隧道把两张面暴露给远端：

- **鉴权面**：走 `wecom-mcp.tbug.cc`，带 Bearer token，提供全量 `wecom_*` 工具给自己的 agent 用。
- **公开面**：提供 14 个只读工具，无 token，路径带不可猜前缀，专门给同事用。严禁把写操作或任意路径读取工具放上去，否则拿到 URL 的人就能顺着路径读本机钥匙。

查询基于本地快照，最长滞后十分钟。

## 为什么不把库拷到 VPS

曾经试过用 rsync 把解密库同步到 VPS，但 Mac 上行带宽太慢，全量传输要几十分钟且经常中断，方案已经放弃，只保留 MCP 直连本机库。

在 Linux 上查询本身只是读 sqlite，真正卡住的是平台门和 macOS TCC 权限：launchd 直接跑解密脚本会因 TCC 读不到容器目录而静默返回零条，必须走本机 SSH 绕一层，靠 `sshd` 会话的全盘访问权限去解密。

## 一条隧道与合盖故障

一条 `cloudflared` 隧道承载四个 ingress：鉴权 MCP（`wecom-mcp.tbug.cc`）、公开只读面、SSH（`mac-ssh.tbug.cc`）和桌面，不要新建第二条隧道去加桌面。

**合盖会睡**：笔记本合盖休眠后，公开面和 SSH 会一起断开。zeus 连不上企微时，经常不是钥匙坏了，而是 Mac 合上了。
