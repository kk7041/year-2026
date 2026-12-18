定价页、Studio、官方画廊、MCP `list_models` 共用一层目录。改一处，四处要一起对。

## tab

`catalog_tabs` 是逗号分隔。常见：`text`、`image`、`video`、`reasoning`、`long_conversation`。空或只有未知值时，公开目录会当成 text。决策模型必须显式带 `reasoning`，否则会进对话画廊。

侧栏「生图 / 生视频参数」只列出 tab 含 image/video 或已有 studio JSON 的模型。表单改 `image_studio` / `video_studio`。MCP 还会读 JSON 里多出来的键：图 background / output_format / seed / enhance_prompt / 像素 size；视频 reference_audios / generate_audio / task_type / quality / output_format / seed。页面没有入口不等于模型不支持，要改走同一 PUT 的 JSON。

## 生图 / 生视频上游

只有 BeatAPI。没 Evolink 生图，没老胡生图。完成态 `succeeded`（网关可映射 `completed`），结果 `output.media` / `output.r2_url`。别按 Evolink `result_data` 写轮询。

GPT Image 两条线路：不带 `-beta` 按 token；带 `-beta` 按张固定价。别把无 beta 的 ID 当固定价转。

默认图渠道 `beatapi_image.model_pattern` 必须保持 NULL。`channel model-add` 会把 NULL 变成单元素数组，其它图模就挤出默认渠道。绑新模型只写其它 image 渠道的 `unsupported_models`。

## 参考图

| 字段 | 放什么 | 不要放 |
| --- | --- | --- |
| `images` | 首帧 / 尾帧 | 角色、商品、风格 |
| `reference_images` | 角色、商品、风格 | 首尾帧 |
| `reference_videos` | 参考视频 | 和 `images` 同发 |

data URI 参考图网关解码后上传公开 R2 `api_inline/`，换成 HTTPS 再打上游。单张解码后 ≤10MB。文档不要再写「禁止 data URI」。

## 画廊过滤

`pelicanChatModels` 挡：

- `catalog_tabs` 含 `reasoning`
- `jev-*`
- 厂商 `typesafe`

不要补 `muse-*` 前缀过滤。cron、页面选型、公开画廊共用这一层。提示词钉死 Simon 原句 `Generate an SVG of a pelican riding a bicycle`。
