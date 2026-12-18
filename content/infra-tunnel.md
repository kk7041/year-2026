个人域名要进管家、进企微、进 Mac，但不能把产品域的钥匙借过来。`tbug.cc` 几乎都经 Cloudflare。`*.aicodewith.ai` 是另一套账号。

工作台前端在 Vercel Hobby，`tbug.cc` 和 www 指过去。飞书探活 `bot.tbug.cc`、网页 `harness.tbug.cc` 指 staging Traefik。运营点查 `ops-mcp.tbug.cc` 是个人账号 Worker，门户 `ops.tbug.cc` 走 Cloudflare MCP Portal。给运营只发门户地址，走邮箱 OTP，不要发上游 Bearer。加人改 Rule group，不要每条策略改一遍。

`api.tbug.cc` 指阿姆斯特丹个人 VPS，代理必须关。打开会把 Reality 和节点页打坏。人只看见「节点挂了」，其实是橙云把伪装协议拆了。

企微和 Mac 共用一条隧道 `wecom-mcp`，配置在 Cloudflare 远程。不要新建第二条去加桌面。按 host 分：`wecom-mcp.tbug.cc` 鉴权 MCP、公开只读、SSH `mac-ssh.tbug.cc`、Try Omarchy 的 noVNC。Mac 上 launchd 跑 `cloudflared`。合盖会睡，公开面和 SSH 一起断。这就是为什么「zeus 连不上 Mac」经常不是钥匙坏了，是笔记本盖上了。

Access 组织是 `tbug`，IdP 只有邮箱 OTP。不要用产品账号的人。Harness 曾经有 Traefik basicAuth，后来按「不用登录」拆掉，URL 即入场券。要收紧才上 Access。运营门户类型必须是 MCP 门户，不要做成普通自托管——做成自托管，OTP 过了仍要再贴 Bearer。

VPS 网页桌面那套 Access 已经拆了。不要把 `omarchy.tbug.cc` 切到 VPS。网页 VNC 出国打字会卡，收益抵不过。

打不开时先看哪。橙云会让 `harness.tbug.cc` 卡打字，不是两个容器同机。1010 是产品 Worker 要浏览器 UA。隧道 421 是 MCP 没放允许的 host。SSH banner 空，去阿姆斯特丹的 KiwiVM。
