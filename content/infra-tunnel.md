个人域名 `tbug.cc` 的入口几乎都经 Cloudflare。产品域 `*.aicodewith.ai` 是另一套账号。

## DNS 合同

| 名字 | 指哪 | 代理 |
| --- | --- | --- |
| `tbug.cc` / `www` | Vercel Hobby 工作台前端 | 开 |
| `bot.tbug.cc` | staging Traefik → 飞书 bot `:8787` | 开 |
| `harness.tbug.cc` | 同一台 Traefik → Harness 3081 | 开 |
| `ops-mcp.tbug.cc` | 个人账号 Worker | 开 |
| `ops.tbug.cc` | Cloudflare MCP Portal | 开 |
| `api.tbug.cc` | 阿姆斯特丹个人 VPS | **关**。别改 |
| `wecom-mcp.tbug.cc` | 隧道 → Mac `:8765` | CNAME 隧道 |
| `wecom.tbug.cc` | 隧道 → Mac `:8766` 公开只读面 | CNAME 隧道 |
| `mac-ssh.tbug.cc` | 隧道 → Mac sshd 22 | CNAME 隧道 |
| `omarchy.tbug.cc` | 隧道 → Mac noVNC `:6080` | CNAME 隧道 |

`api.tbug.cc` 代理关着。打开会把 Reality / 节点页打坏。

## 一条隧道，四个 ingress

隧道名 `wecom-mcp`，配置在 Cloudflare 远程，不是本机 yaml。不要新建第二条去加桌面。404 前按 host 分：

```
wecom-mcp.tbug.cc  → 127.0.0.1:8765   企微鉴权 MCP
wecom.tbug.cc      → 127.0.0.1:8766   企微公开只读
mac-ssh.tbug.cc    → 127.0.0.1:22     SSH
omarchy.tbug.cc    → 127.0.0.1:6080   Try Omarchy noVNC
```

Mac launchd `com.tbug.wecom-tunnel` 跑 `cloudflared tunnel run --protocol http2`。合盖会睡，公开面和 SSH 一起断。

## Access

Zero Trust 组织 `tbug`，IdP 只有邮箱 OTP。不要用产品账号的人。

- `ZEUS Harness`：`self_hosted`，`harness.tbug.cc`。现在 Traefik basicAuth 已经拆掉，URL 即入场券。要收紧才上 Access。
- `Ops Portal`：类型必须 `mcp_portal`，不要 `self_hosted`。给运营只发门户地址，走 OTP，不要发上游 Bearer。
- 运营 MCP、企微归档 MCP 绑在门户后面。加人改 Rule group，不要每条策略改一遍。

VPS 网页桌面那套 Access 已经拆了。不要把 `omarchy.tbug.cc` 切到 VPS。

## 打不开时先看哪

- 橙云：浏览器按键出国，`harness.tbug.cc` 会卡打字。不是两个容器同机的问题。
- 1010：打 `agent.aicodewith.ai` / MCP 域要浏览器 UA。
- 隧道 421：MCP 没放 `allowed_hosts`。
- SSH banner 空：阿姆斯特丹内存满了，去 KiwiVM。
