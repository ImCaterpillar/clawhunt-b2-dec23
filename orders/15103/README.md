# 梨园保卫战 · Orchard Watch

使用 Python 3.9、Node 24、Chrome 159 复验。在解压目录运行 `python3 -m http.server 4179 --bind 127.0.0.1`，打开 `http://127.0.0.1:4179/starter/` 查看起始地图，打开 `http://127.0.0.1:4179/` 运行完整成品。游玩无需网络、账号或外部素材。

## 玩法与结果

初始 4 点园心、85 金。波间建塔，战斗中不能改建。荆棘单射，霜雾命中后减速一半 15 步，果炮对命中点周围 86 的目标溅射。升级花 35 金，拆除返还总造价 60% 向下取整。每波击退一只得 4 金，前三波结束各得 12 金。按推荐策略四波结束的实测为击退 6、14、22、34，园心均 4，金币 46、55、64、57。

## 验收

|原始要求|入口与达标条件|
|---|---|
|完整塔防题|`requirements.md`、`starter/index.html`、`index.html`、`src/`、`assets/` 齐全|
|工程可运行|本地 HTTP 后起始工程和成品均打开，桌面鼠标、375 宽触控可玩|
|验收材料|`tests/waves.mjs` 规则检查，`tests/browser.cjs` 浏览器回放，`tests/agent-rubric.md` 试玩表|
|明确达标|无塔失败，推荐布防四波胜利。规则脚本还检查余额、升级、拆除、范围攻击、减速、暂停和重开|
|来源授权|`sources.json` 和 `assets/LICENSE.md` 记录 Phaser MIT 来源、哈希及自有内容授权|

## 复验

```sh
shasum -a 256 -c SHA256SUMS.txt
node tests/waves.mjs
npm install --no-save --package-lock=false playwright@1.65.1
node tests/browser.cjs
```

规则结果在 `evidence/waves.json`，桌面和窄屏浏览器结果在 `evidence/browser.json`，截图位于 `evidence/`。`process.md` 记录平衡调整和试玩反馈。
