Mac 是隧道的源站，不是又一台 VPS。容器经 Cloudflare 回来。

## launchd

`~/Library/LaunchAgents/`：

| plist | 干什么 |
| --- | --- |
| `com.tbug.wecom-tunnel` | cloudflared http2 |
| `com.tbug.wecom-mcp` | 鉴权 MCP `:8765` |
| `com.tbug.wecom-public` | 公开只读 `:8766`，URL 带不可猜前缀 |
| `com.tbug.wecom-caffeinate` | `caffeinate -dims`，合盖仍会睡 |
| `com.tbug.wecom-refresh` | 每 10 分钟本机 ssh 再跑解密 |

测试残留 `com.testwecom.*` 已清。刷新不能让 launchd 直接跑解密脚本：TCC 读不到 `~/Library/Containers`，会静默 0 条。要 `ssh tbug@127.0.0.1` 绕一层，sshd 会话才有全盘访问。

查询是快照，最长滞后 10 分钟。公开面限流、不放写工具、不放能读本机任意文件的工具。

## 本机还有什么

- 飞书 CLI `lark-cli`：用户身份，不是 VPS bot。发消息默认本人。凭证在 Keychain。
- Codync：本机 Grok Bot 替代，走 `zeus-acp`，不要选官方 Pi 后端。Grok Bot.app 已卸，CLI `~/.grok` 没动。
- `gmgn-cli`：Meme 查询和交易。密钥 600，不进这页。
- Node 24 才能跑本机 DSH web。brew 默认 Node 25 缺 dylib 会 Abort。
- Try Omarchy：QEMU + Virtio GPU，画面在 Cocoa。网页口是客机 wayvnc + noVNC。鼠标要点客机光标 `invisible=false`，杀掉全屏屏保，URL 加 `show_dot=1`。不要 `--reset-storage`，不要擦 wecom / mac-ssh。

## Mini 和 Spark

Mini 经 Mac 跳。2026-12-18 LAN 和旧 MagicDNS 都挂了。别人家的 Mini 不要当这台。Codync 十人组计划还停在这台，没建仓。

Spark 三台 GB10，只在用户说连 Spark 时才 SSH。管理面 Wi‑Fi，数据面 RoCE。其中一台没有 ConnectX-7，出网走本机 mihomo。sudo 密码不写这页。
