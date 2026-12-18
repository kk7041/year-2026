前置：一台登录着企微桌面端的 Mac。

1. `bash deploy/install.sh` 把 vendor 内核装到 `~/wecom-agent`
2. 选当前登录账号的 `WECOM_PROFILE`，跑解密
3. 再跑 install：起 HTTP MCP、只读公开面、cloudflared 隧道

远端 agent 打隧道域名上的 `wecom_*` 工具，不需要和企微在同一台机器。
