云账号也不要混。这页只写谁管什么。token 值不写。

## GitHub

账号 `kk7041`。年终数字、私有仓计数、clone 都走 pid1 `GITHUB_TOKEN`。git HTTP 用 `x-access-token`，不要 Bearer。记忆里旧 PAT 已经 401。

Agent Chat 的 GitHub 插件是另一套 GitHub App，不是登录用的 OAuth client。

## Vercel

| 团队 | 干什么 | 别当成 |
| --- | --- | --- |
| `exit-sea` | 旧生产。CMS / 文档站还可能在。本账号是 DEVELOPER 不是 OWNER | 现网 dashboard |
| Hobby `tb-ug` | `tbug.cc` 工作台前端 `zeus-workbench` | 产品站 |

`vercel whoami` 不带 `--scope` 会打到 Hobby，403。exit-sea 的 token 不要绑 `tbug.cc`。Hobby 操作走本机 CLI，不要用团队 token。

## Cloudflare

产品 `tiny-meadow`：Worker、R2、`*.aicodewith.ai`。个人 `tbug.cc`：D1、隧道、Access、运营 MCP。两套 token 撞了，记忆脚本会拒。不要用 Chrome 标签页打 Cloudflare 写 API，会 403 并把 dash 会话踢掉。

R2 桶在产品账号：公开素材、Agent 文件、备份、HappyMoMo、以及一些旧项目桶。个人账号面板还没开通 R2。

## 阿里云

SLS 只读 RAM。真正能查的是美西 Project。上海 / 深圳列得出名字，LogStore 读不了。

## 不要写进这站的

AccessKey、Cloudflare token、Vercel token、SSH 私钥、数据库 URL、聊天 ID、测试账号密码、税局口令。记忆里有，公开页没有。
