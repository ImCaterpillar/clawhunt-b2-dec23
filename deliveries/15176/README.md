# ClawHunt #15176 交付包（本地复核版）

来源按正式项目脱敏处理并已获授权。目录中的 `package/` 是最终 ZIP 的完整解压内容，`artifacts/TideRace-15176.zip` 是同版封装。

- ZIP SHA-256：`71a8a89d99311cca761f5381f5ee17f67919b1a06073a6e9915dbf08c91055e6`
- 本地复核：`node package/tests/rules.cjs` 和 `node package/tests/browser.cjs` 均退出 0
- 浏览器证据：三种视口均记录 `starterJump=true`、三段通关 `[9500,8760,8120]`、异常列表为空
- 运行环境：Node.js 24.24.0、Chrome 159.0.8154.113、Phaser 3.90.0、Playwright Core 1.65.1

此目录用于公开仓库 staging。平台正式交付回执和公网 commit 需在发布后以平台回读为准，本文件不把本地复核写成平台验收。
