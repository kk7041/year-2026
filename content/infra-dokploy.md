Dokploy 有两套。成员 API 不是上帝视角。按错面板，发的是测站，人却在等生产。

生产在洛杉矶。dashboard 现网和 PR 预览都在这里。交 PR 等 `*.aicodewith.dev`。Vercel `exit-sea` 只留旧项目。SLS `aicodewith_web` 吃的是这套容器 stdout。页面报错来这里，不要去翻网关。

staging 面板在 `dokploy.mergio.dev`。成员 key 只见项目 `aicodewith` 和 `galoro`。列服务器会 401。飞书 bot、Harness、CLI 改 env、域名、挂载，走 SSH 加面板库。`tbug_zeus` 成员 API 看不到，域名却是 `bot.tbug.cc`。Harness 的 env 文件必须相对路径，绝对路径在 Dokploy 容器里看不见，发版会带着空环境起来。CLI 项目已进成员可见列表，能点部署。ApiRuna 合 main 打俄语站。嵌桌面那个项目已删，不要重建。

挂载接口必须带服务类型和服务 ID。只传应用 ID 会建孤立挂载，容器里看不见卷。对话丢过一次，就是卷挂在项目上、没挂在进程上。测试库和 SSH 同机不同口。别把 SSH 端口当数据库。生产 `claude_code` 不在这台。

改应用环境走面板自己的接口，不要直接改面板库里的密文。飞书 bot 和 Harness 改源码必须重建镜像。只改插件可以 overlay。发版脚本先把当前 mcp、settings、白名单写到已有卷，再调 Dokploy。面板点重新部署会在新进程起来前清掉可写层。人会以为 skill 被删，其实是发版方式。

Harness 登录框已拆。Traefik 里 basicAuth 名字还在，定义换成无害头，热加载。URL 即入场券。不要再在宿主机裸 compose。inotify 默认一百二十八会被现网占满，解析会报打开文件过多。已经调到 1024，不要调回去。
