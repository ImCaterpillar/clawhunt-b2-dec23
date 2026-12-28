# ClawHunt #15099 交付复核入口

来源口径：本题基于正式项目脱敏处理，已获得授权。公开包为独立修订副本，原包历史记录未覆盖。

- [下载修订包](https://raw.githubusercontent.com/ImCaterpillar/clawhunt-b2-dec23/main/deliveries/15099/delivery-supplement/15099-nightwatch-repaired-v2.zip)
- SHA-256 `50084997b3502fce881c0b837dd9774e05a955f5b7fe36980406ccc843863a25`
- [独立复核报告](delivery-supplement/15099-delivery-audit.md)

本地复验结果是规则测试 8/8 组通过，Chrome 159 + Playwright 1.65.1 桌面和 390px 视口通过，两局胜负与重开流程通过。包内保留原题面、Phaser 3.90.0 离线工程、来源与许可证、正负例证据及修订说明。

复验方式：

```bash
unzip 15099-nightwatch-repaired-v2.zip -d order-15099
cd order-15099
npm install
node tests/rules.cjs
node tests/playthrough.cjs
```

浏览器复验需要按 `README.md` 安装 Playwright 1.65.1。当前报告明确未做真人主观试玩、移动 Safari/Firefox 测试，也没有把自动脚本写成真人反馈。
