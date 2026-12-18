公开文件走 R2，域名 `assets.aicodewith.ai`。字节尽量不经过 dashboard 和网关。

## 前缀合同

同一只产品桶，前缀分开：

| 前缀 | 谁写 | 给谁用 |
| --- | --- | --- |
| `user_upload/` | 网站登录 `POST /api/user/image-upload` | Studio 参考图、用户素材 |
| `mcp_upload/` | 生图 MCP `prepare_upload` | CLI 本地文件，不打 dashboard 上传口 |
| `api_upload/` | `POST /api/v1/uploads` 预签名 PUT | 第三方工作台。60 秒预签名，jpeg/png/webp 10MB，mp4/mov 50MB |

不要打网关 `POST /v1/files`。MCP 不要走网站上传口。`.com` 资产域名改写成 `.ai`。

Agent 会话文件另有桶，不和公开素材混。沙箱在 Cloudflare Container，文件在 R2。

## 抓包桶

全员请求抓包是另一只私有桶，对象 AES-256-GCM 信封。失败不写本地盘。白名单明文在 `raw-requests/`，风控看原文读的是这份，不要把加密 `capture/` 对象塞给那个口。生产根盘打满过一次之后，本地卷抓包已经关掉。

网关把 data URI 生图参考图解码后上传公开 R2 `api_inline/`，换成 HTTPS 再打上游。单张解码后 ≤10MB。
