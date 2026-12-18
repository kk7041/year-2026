Agent 要有手，不能只聊天。

- Worker + Durable Object 会话
- Studio 生图 / 生视频，参考图合同
- GitHub MCP OAuth
- 模型向上兼容网关，不让网关为 Agent 改协议

Durable Object：`ChatAgent` / `SessionIndex` / `AdminIndex` / `AgentSandbox` / `DeviceAccount`。会话文件在 R2，沙箱是 Cloudflare Container。发版 `scripts/deploy-api.sh`，不要 wrangler。日志进 SLS `aicodewith_agent`。

学到的：没有 prompt 的确认卡会空跑。参考图 URL 要强制注入工具参数，不能只写在用户文本里。GPT 时钟不要写进 `instructions`，`prompt_cache_key` 按 session 钉。
