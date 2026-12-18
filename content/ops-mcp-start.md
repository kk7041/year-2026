只读点查禁止全表扫。挂在个人 Cloudflare 账号，不是产品账号。Hyperdrive `ops-pg` 连生产只读，不是任意 SQL。绑数组要用 PG `{a,b}` 字面量。工具分 PG 点查和 SLS 点查。企微归档不在本仓。

学到的：排障走只读 MCP，写生产走运营后台 JSON + diff。
