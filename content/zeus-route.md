人以为「自动路由」会按消息挑模型、挑渠道。实际只有一条环境路由。网页能打开，是一层免 token 转发，不是 Traefik 巧合。

![一条环境路由，一层免 token 转发](figures/zeus-route.svg)

## 环境路由

`src/kernel/model-route.ts` 是飞书、CLI、网页共用的那一份。真源是 `ZEUS_PROVIDER` / `ZEUS_MODEL` / `ZEUS_BASE_URL` / `ZEUS_API_KEY`。`DEEPSEEK_BASE_URL` 和 `DEEPSEEK_API_KEY` 只是别名，`ZEUS_*` 赢。全空缺省：`zeus-proxy` / `deepseek-v4-pro`。

飞书固定用启动时解析出的那条，不按轮换。网页聊框的 `model/selection` 每轮只盖 **model id**。不能换 provider，不能换 base URL。人以为换模型等于换中转站。只换名字。

不要在 `zeus-proxy` 上写路由级 `reasoning:`。pi-ai 会把它套到每一个模型。`reasoningEfforts: false` 的 Flash / Haiku 会 `UNSUPPORTED_REASONING_EFFORT`。思考档只写在各模型自己的 `reasoningEfforts` 里，选择器自选。

### `src/kernel/model-params.ts`

数字在 `bin/model-params.json`。飞书 / CLI 读这份：默认 `maxTokens` 8192、思考关。`ZEUS_REASONING` 才开思考。网页不读这份 json，用 profile 里的 `defaultMaxTokens`。这不是路由。不选渠道。

### `src/config.ts`

飞书 bot 的 provider / model / 地址全走 `model-route`。Harness 模板、`agent/settings.json`、`dsh/profile-web/cordis.patch.yml` 必须同一套字面量。不要在网页回退里写第二套生产 host。

## 免 token 转发

### `dsh/dsh-web-proxy.js`

dsh 首页只认 cookie 或 `?token=<本次进程 launch token>`。浏览器自己拿不到 token。代理只对首页 GET `/` 动手：先原样透传；**只有上游 401** 才从日志里读最近一次 token 重发。其余 HTTP 和 WebSocket upgrade 原样透传。不改 Host / Origin / Cookie。

必须自己吃 303。dsh 种 cookie 后回 `Location: ./`。Chrome 把 `./` 当成同一个 URL，直接回给浏览器就是死循环。代理带上 `Set-Cookie` 再 GET `/`，把 200 HTML 和外加那颗 cookie 交给浏览器。重启后浏览器还带着旧 `dsh-auth-*`。带坏 cookie 去换 token 会一直 303。首页先剥掉再请求。

### `dsh/dsh-web.sh`

先 `seed-dsh-home.sh`，再起 `dsh web`，等日志出现 `token=`，再起代理。公网看到的是代理口，不是 dsh 自己那一层。人以为 `harness.tbug.cc` 能开是因为关了鉴权。鉴权还在。少的是浏览器拿不到的那一颗进程 token。

## 启动时重写 profile

### `dsh/seed-dsh-home.sh`

每次启动把烤盘 profile 覆盖到 `$DSH_HOME/profiles/web`。named volume 可空。用 env 改第一处 `baseURL`，以及默认模型的 provider / model。优先级：`ZEUS_BASE_URL` → `DEEPSEEK_BASE_URL` → 缺省。另按 `ZEUS_HMR` 写 hmr。不重写模型目录。不按消息选模型。

网页循环是官方 `agent-loop`。`dsh/zeus-harness/pi-model.js` 还在仓里，网页不再接。换模型不生效，先看官方 selection 和 profile 目录，不要去改那份旧映射。

## 中转重试不是换路

飞书 / CLI 走 `src/kernel/proxy-retry.ts`。重试次数不封顶，用户 abort 才停。按**文案**分：断流、429、5xx、busy 可重试；额度、鉴权、审核、上下文超长立刻失败。飞书气泡写「中转站断开，第 N 次重试」。

网页走官方 `@deepseek-ai/dsh-llm-retry`。按提供方 **code** 分。省略策略时最多 5 次，不是无限轮询。`dsh/zeus-harness/proxy-retry.js` 只是 kernel 薄导出，网页循环不用它。

人以为网页也会一直重试。默认不会。人以为两套分类器一样。一套吃字符串，一套吃 code。中转抖了就重试，不是换路上游。
