云账号混用，看起来像权限故障，其实是钥匙开错了门。人少等的是「403 再换一把 token」。

账本少错的是用产品钥匙改私人 DNS。

GitHub 账号 `kk7041`。年终数字、私有仓计数、clone 都走本人 token。

git HTTP 用访问令牌那种写法，不要 Bearer——Bearer 会直接告诉你凭证无效。

Agent Chat 的 GitHub 插件是另一套 GitHub App，不是登录用的 OAuth。

两套混了，人能登网站，Agent 却拉不下仓库。人少等的是「仓库在，手却没有」。

Vercel 团队 `exit-sea` 是旧生产。CMS 和文档站还可能在。

本账号是开发者不是所有者。现网 dashboard 不在这里。

Hobby 团队 `tb-ug` 只扛 `tbug.cc` 工作台前端。不带团队去问身份，会打到 Hobby，然后 403。

产品 token 不要绑个人域。人合完 main 以为上了，客服按 Runtime Logs 查，查到的是旧站。

所以页面迁到 Dokploy。人少等的是拿 Hobby 当现网的那一轮。

Cloudflare 产品账号 `tiny-meadow`：Worker、R2、产品域。

个人 `tbug.cc`：D1、隧道、Access、运营 MCP。两套 token 撞了，记忆脚本会拒。

不要用浏览器标签页打 Cloudflare 写接口，会把控制台会话踢掉。R2 桶在产品账号。

个人账号面板还没开通 R2，不要往那边建用户图库。人少等的是把用户素材建到管家账号再搬回来。

阿里云 SLS 只读。真正能查的是美西 Project。

上海、深圳列得出名字，LogStore 读不了。钥匙在国内，现网日志在美西——查错区会以为「今天没日志」。人少等的是那十分钟空查询。

Grafana 只读。值班看渠道，不改价。

账号 `yongxing` 是排障角色名，不是邮箱。点查走只读视图 `owner_read`，不要把只读账号当成写库的人。

AccessKey、Cloudflare token、Vercel token、SSH 私钥、数据库 URL、聊天 ID、测试账号密码不进这站。记忆里有，公开页没有。
