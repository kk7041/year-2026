定价页、Studio、官方画廊、MCP 列表共用一层目录。改一处，四处要一起对。这是产品能不能被讲清楚的那一层。没有这层，人会在定价页看见一个模型，进 Studio 没有参数，进 MCP 被拒。

`catalog_tabs` 是逗号分隔。空或只有未知值时，公开目录会当成对话。决策模型必须显式带 `reasoning`，否则会去画鹈鹕。Jev 是决策，不是画手。Muse Ember 进 reasoning，不要当 pelican 过滤问题。空 tab 的默认值太好心，好心会把不该展示的模型送进画廊。

侧栏「生图 / 生视频参数」只列出该出现的模型。表单改 `image_studio` / `video_studio`。页面没有入口不等于模型不支持，JSON 里多出来的键 MCP 仍会读。seed、background、reference_audios 不在表单里，不代表模型不会。要改走同一 PUT 的 JSON。

上游只有 BeatAPI。没 Evolink 生图，没老胡生图。完成态是 `succeeded`。GPT Image 不带 `-beta` 按 token，带了按张。别把两条线路转错。转错一次，人按张付钱，账本按 token 扣，客服工单会写成「乱扣」。

默认图渠道的 model pattern 必须保持空。往里面写一个名字，其它图模就挤出去。绑新模型只写其它渠道的不支持名单。这是目录的物理规则，不是命名洁癖。

参考图分字段。`images` 放首尾帧，`reference_images` 放角色和商品。不要同发。data URI 网关会先传到公开 R2，再打上游。文档不要再写禁止。页面必须能贴，上游必须吃 URL。

画廊过滤走 `pelicanChatModels`：挡 reasoning、`jev-*`、厂商 typesafe。不要补 `muse-*` 前缀。提示词钉死 Simon 原句：一只鹈鹕骑自行车。加约束会变成另一场考试，模型之间就比不出同一件事。
