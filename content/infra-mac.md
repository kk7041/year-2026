Mac 是隧道的源站。容器不跑企微，VPS 也解不开那份桌面库。

launchd 在本机养五件事：cloudflared、鉴权 MCP、公开只读面、防闲时睡眠、每十分钟刷新解密。公开面 URL 带不可猜前缀，限流，不放写工具，不放能读本机任意文件的工具。曾经想过把解密库 rsync 进 VPS，Mac 上行只有几十 KB，六十三兆要四十分钟，方案放弃。收益是 zeus 仍能查企微，前提是这台电脑开着。

刷新不能让 launchd 直接跑解密脚本。TCC 读不到容器目录，会静默零条。要本机 ssh 绕一层，sshd 会话才有全盘访问。查询是快照，最长滞后十分钟。人问「刚发的消息呢」，先看刷新，再看合盖。

本机还有飞书 CLI，用户身份，不是 VPS bot。发消息默认本人。Codync 走 `zeus-acp`，不要选官方 Pi 后端——选了会丢掉管家身份。Grok Bot 应用卸了，CLI 没动。本机 DSH web 要 Node 24。brew 默认 25 缺库会直接 Abort。

Try Omarchy 画面在 Mac Cocoa。网页口是客机的 wayvnc。鼠标要点客机光标可见，杀掉全屏屏保。不要重置存储，不要擦 wecom 和 mac-ssh。VPS 上嵌过一份，打字卡，已拆。

Mini 经 Mac 跳。十二月 LAN 和旧 MagicDNS 都挂了。别人家的 Mini 不要当这台。Spark 三台 GB10，管理面 Wi‑Fi，数据面 RoCE。其中一台没有网卡，出网走本机代理。sudo 密码不写这页。只在说连 Spark 时才连。那是训练和烤机，不是客服路径。
