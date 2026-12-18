三套鉴权不要混：用户登录、网关 API Key、内部 / cron。

## 用户登录

控制台登录走 Supabase。业务 ID 是 `users.id`，登录 UUID 在 `users.supabase_user_id`。网关和流水认业务 ID。

财务开票后台也是 Supabase JWT，不是自家 JWT。浏览器不要直连 supabase.co 刷 token，走站点 `/api/auth/login` / `/api/auth/refresh`，否则国内没 VPN 会卡死上传。

## 网关 Key

用户 Key 是 `sk-acw-`。模型权限走黑名单 `permissions.denied_models`：缺字段或空数组 = 全开，新模型默认可用。故意关过的不要自动打开。

Key 还可以按服务钉死 `channel_codes`。有这个键时只留白名单渠道；空数组 = 该服务全拒。和档位白名单同时存在时取交集。

管理员停用的 Key 用户不能自己打开。风控停的 Key 用户可以再开。封账号不会自动停 Key，也不会踢已登录会话。

MCP OAuth 在网站完成。签发 `source=mcp` 的 Key，不占五把上限。生图 MCP 和社媒 MCP 共用同一把，网关按路径放行。`resource` 默认放行 `mcp.aicodewith.ai` 和 `social-mcp.aicodewith.ai`。

Agent Chat 专用 Key `purpose=agent`，仍走网关扣费，不进用户列表、不占把数。浏览器 token 是短 TTL JWE，管理口带 Origin 直接 403。

## 内部 / cron

运营后台 JSON 要 admin session。企微自动发体验额度是部署环境 token，不是 admin session。抓包、画廊刷新、对账走 cron Bearer。这些口不要暴露给浏览器。
