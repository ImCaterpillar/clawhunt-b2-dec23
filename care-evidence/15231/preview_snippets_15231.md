# 订单 #15231 · V1 局部预览与定位摘录

- 交付：GitHub Release 资产 `order-15231.zip`（tag `order-15231-1b736c06b5`，8,060,280 字节，86 个文件）
- 归档 SHA-256：`1b736c06b591298e8fea0c2cff6346b625d9b774121384223dcf8720e90a9a9e`（前缀 `1b736c06b5`）
- 摘录来源：上述归档的干净解包副本，行号与包内文件逐字对应。

## 1. 关键文件 SHA-256

| 文件 | 字节 | SHA-256 |
|---|---:|---|
| `README.md` | 5954 | `edade3b95156e91e1b71685aebb8e5a6959e1966fe1cbf05112a48f66e2a502d` |
| `requirements.md` | 6363 | `8fedb8de1002892f1715a2671d418af4b36a068afa6df3c6b33b92fcabd81776` |
| `DESIGN.md` | 4925 | `7c60ee8129c7885a912454d1a980fa8009d1637e70e56802b6ee7ca490735592` |
| `SOURCES.md` | 3212 | `2b58cb63f4ed08a1e3fd1b94f7ce389de6d56c357ec8665804b8e44505b61a94` |
| `play.html` | 564693 | `eb162eda037eb5a5c18791da78e9bf76a5fad2dddacc538d01f2d97d2d74484a` |
| `evidence/SHA256SUMS` | 7663 | `1e1e21fa355c621ed5719e43a2034b4a48882e4b7e7748b9bcdf556b68ff98b8` |
| `evidence/verification.json` | 18697 | `8f21d0233eef5d465e5b3dc6359a78a9a83b379fa483db8f6332f0b6df1ba046` |
| `evidence/score.json` | 2761 | `2f49d7ce5dd3932fb753ce9885a4672eaacc40030ac8099215cbfdaec8bea2e4` |
| `evidence/mutation.json` | 4258 | `91fc0ed2376012e3eec7a513c285693bed854c44845606f898158b92acbb011b` |
| `evidence/bot-playtest.json` | 11211 | `20757ab6bbc6359d819da2d54b533fef238d88451e3724c4fdca559a4a71703e` |
| `evidence/playtest-results.json` | 30799 | `9564e358a4311c8c328b05b1ef84e18be5bd108a213259f17acfd0b35ae1dadb` |
| `tests/verify-package.mjs` | 4633 | `8c98b63883210077ddc5420dacce1f8c6202d88afba536a4281c5cab2ba7144d` |
| `tests/gameplay.spec.js` | 45725 | `9c502f94492f9791e33ec93d0f41c6d8b852fd250113a848dc29293b9c7fd537` |
| `rubric/playtest-rubric.json` | 3847 | `c06e3fd98c83f02f1fa411b17813d54e450a465a394bc9ce18a62d78e7f3da55` |
| `docs/agent-playtest.md` | 4765 | `b2e3b01b6561bfc57b36686a968f982f11e74a6750be4a13a7a5b982be92fb12` |
| `LICENSE` | 1083 | `ed8db3a3fe10524dccaa096a20b2cbf43aa7d6c4b61c04478c56c505d9760f3f` |
| `THIRD_PARTY_LICENSES.md` | 5904 | `dda0800d1f022d8f112f456f9bd7d6e03c46608f9bd8e466ab2cf8ad4f0bead1` |

## 2. 逐字摘录（带行号）

### 2.1 README.md L3–L16：直接玩、目标、操作表、默认种子

```text
3: **直接玩**　解压后用支持 WebGL 2 的浏览器打开 [play.html](play.html)。单页已内嵌脚本和样式，可以断网运行。首次移动、挥剑或冲刺时开始计时。每次进入新房，也会等你先操作。
4: 
5: **目标**　灰烬前厅、沉钟回廊、裂焰祭坛各有一批守卫。清场后，走进小地图上的绿色方块，挑一件遗物。第四室击倒烬王即通关。绿色瓶子补生命，蓝色碎片补护盾，沿地面铺开的浅绿液体有毒。
6: 
7: |操作|键鼠|触屏|
8: |---|---|---|
9: |移动|WASD 或方向键，按屏幕方向走|左下摇杆|
10: |挥剑|J 或空格自动朝向近敌，鼠标左键朝指针挥剑。按住可连击。|按住剑，自动朝向近敌|
11: |冲刺|Shift、K 或鼠标右键，优先沿移动方向|轻触蓝色箭头|
12: |暂停与继续|Esc、P 或右上角暂停钮|暂停钮与继续按钮|
13: |选遗物|数字 1、2 或点击|触碰所选遗物|
14: |重开|暂停或结算后按 R 同种子重开，或输入新种子|暂停或结算后选择同种子重开或新旅程|
15: 
16: 默认种子 417。声音默认关闭，点喇叭启用。小地图中白点是玩家，红点是敌人，绿色圆点是圣水。出口由金色方块变绿时才可进入。巡逻扇区表示视野，红圈是即将受击的范围。亮环扩到外沿时结算。
```

### 2.2 README.md L18–L27：交付目录

```text
18: ## 交付目录
19: 
20: |入口|用途|
21: |---|---|
22: |[原始需求与追踪表](requirements.md) · [设计](DESIGN.md)|工单原文、开发题、R01 至 R20、规则边界|
23: |[空房](starter/) · [素材](assets/)|独立起始工程、场景草图、平衡表|
24: |[参考工程](workspace/) · [离线成品](play.html)|同一源代码生成的模块版与单文件版|
25: |[试玩方案](docs/agent-playtest.md) · [评分表](rubric/playtest-rubric.json)|三局操作、判据和 85 分及格线|
26: |[迭代记录](docs/development.md) · [实测证据](evidence/README.md) · [文件清单](evidence/SHA256SUMS)|改版依据、截图、回放、故障对照、逐文件校验值|
27: |[来源](SOURCES.md) · [第三方许可](THIRD_PARTY_LICENSES.md)|原创部分及第三方依赖的许可范围|
```

### 2.3 README.md L31–L54：从干净目录复跑（环境基线、校验与命令）

```text
31: ## 从干净目录复跑
32: 
33: 实测环境为 macOS arm64、Node.js 20.18.1、npm 10.8.2、ES2022、Three.js 0.170.0、Vite 6.0.5、Playwright 1.49.0 和 Chromium Headless Shell 131.0.6778.33。需要 WebGL 2。以下均从本文件所在目录执行。
34: 
35: 先在原始解压目录运行 `shasum -a 256 -c evidence/SHA256SUMS` 核对随包文件。另取一份解压副本复跑，把副本的 `evidence/` 整个移到工程外。无需预先创建报告目录。请保留 `play.html` 供前两条命令比对。
36: 
37: 根目录和两个子工程各用自己的锁文件。已有完整的 npm 缓存时可设置 `npm_config_offline=true`。本次使用缓存和已安装的浏览器。若本机尚无匹配的浏览器，可在根目录 `npm ci` 后另行执行 `npx playwright install chromium --only-shell`，或将 `CHROME_BIN` 指向兼容的浏览器。首次获取依赖和浏览器需有相应下载源。
38: 
39: ```sh
40: node tests/verify-package.mjs --trace --rights
41: node tests/rebuild-compare.mjs
42: npm ci
43: npm --prefix starter ci
44: npm --prefix starter run build
45: npm --prefix workspace ci && npm --prefix workspace run build
46: npx playwright test tests/gameplay.spec.js --reporter=line
47: node tests/run-bot-playtest.mjs --seeds 417,418,419 --output evidence/bot-playtest.json
48: node tests/keyboard-run.mjs
49: node tests/touch-run.mjs
50: node tests/check-views.mjs
51: node tests/verify-package.mjs --trace --rights
52: node tests/score.mjs
53: node tests/score-mutation.mjs
54: ```
```

### 2.4 README.md L62–L69：结果判读

```text
62: ## 结果判读
63: 
64: 1. `evidence/verification.json` 给出 24 个指定文件和 32 个辅助文件的校验值、20 条需求的双向索引和来源扫描结果。该清单覆盖构建及测试输入。原包全部文件另见 `evidence/SHA256SUMS`，清单自身除外。
65: 2. `evidence/playtest-results.json` 应含 24 条 `passed`。`evidence/bot-playtest.json` 中每个种子应有三次 `won`，同种子哈希相同，阶段序列为 1、2、3。时长按逻辑帧除以 60 计算。
66: 3. `evidence/keyboard.json` 记录三局八方向按键通关和单独的鼠标方向、冲刺检查。`touch.json` 记录离线单页的触控模拟、通关和重开。`views.json` 记录五种视口、首房、空房和草图检查。画面见 `evidence/screens/`。
67: 4. `score.json` 为参考版自动评分，`mutation.json` 为故障对照。预期参考版 100，故障版低于 85。故障副本的测试与评分应各返回 1，外层对照脚本验证预期失败后返回 0。
68: 
69: 评分会核对输入文件和所用报告的 `revision`。改过源码、参数、说明或测试后，请重新构建并在干净副本上生成整套结果。随包的证据说明、校验清单和解压复跑记录是本次开发自测的存档，以上命令不会重生成这三个文件。
```

### 2.5 requirements.md L19–L23：验收原文 AC1–AC5

```text
19: > 1. 一道完整的「roguelike 地牢·Three.js」题：原始需求、起始工程/素材、运行环境、参考成品齐全。
20: > 2. 参考工程能在所述环境运行，游戏可玩、任务可验收。
21: > 3. 至少一种验收材料（可执行测试或 Agent 试玩含 rubric），两种更佳。
22: > 4. 每项验收对应原始需求，有明确达标条件。
23: > 5. 附工程与素材来源及授权说明。
```

### 2.6 requirements.md L33–L52：R01–R20 达标条件

```text
33: |R01|24 个具名文件齐全。空房有可移动角色，单独构建，无成品敌人、首领或通关坐标。|files starter|P1|
34: |R02|Node 20.18.1、ES2022、Three.js 0.170.0、Vite 6.0.5、Playwright 1.49.0。依赖锁定，WebGL 2 可用，离线单页能清首房，全程外部请求和控制台错误均为 0。|files offline T01 T22|P1 P4|
35: |R03|等距三维画面有角色、火盆、警戒范围、圣水、毒池、小地图、房名、击杀进度和生命护盾数值。1280×800、390×844 和 844×390 下主要控件不相交。|T01 T02 T23|V1 V2 V3|
36: |R04|每秒 60 个逻辑帧，移动 4.8 米/秒，10 帧走 0.8 米，斜向同速。步行和冲刺都被墙挡住，开放轴可继续移动。|T03 T04|F1|
37: |R05|mulberry32 生成 32×24 网格，每格 1 米。至出口、圣水及守卫初始格有四向无毒路径。初次失败后重试不超过 8 次。|T05|C1|
38: |R06|默认种子 417。417、418、419 地图不同。同种子逐次回放三次，轨迹哈希相同。12 次守卫掉落仅消耗注入的随机流。|T06 bot|C1 P3|
39: |R07|基础近战每击 25，冷却 27 帧即 450 毫秒。以方向为中心左右各 60°，距离 ≤4 米含边界，超距、超角、隔墙均为 0 伤害。|T07 T08|F2|
40: |R08|空地冲刺 4.5 米，冷却 108 帧即 1800 毫秒。第 1 至 12 帧共 200 毫秒免伤，第 13 帧能受伤。|T09 T10|F3|
41: |R09|巡逻视距 7 米，视角 75°，边界含等号。Bresenham 采样遮挡，隔墙或封闭对角线无法直接锁定。|T11 T12|C2|
42: |R10|从冲刺起点听声，≤4 米进入 ALERT，超出范围且背对时不响应。追击速度 2.8 米/秒，失去目标后 SEARCH 300 帧，无新线索则回 PATROL。|T13 T14|C3|
43: |R11|守卫四向绕墙，两个守卫不穿墙、不相互穿过、不对调格子，中心间距至少 0.74 米。|T15|C3|
44: |R12|初始生命 100，三间普通房各 1 瓶，首领房 0 瓶。受伤后触碰一次恢复到 min(100, 原生命+35)，满血不消耗。|T02 T16|C4|
45: |R13|初始护盾 40，先抵伤后扣血。碎片补 8 或 16，进房补 15，均封顶 40。毒池每隔 45 帧最多扣 12 点。|T02 T17|C4|
46: |R14|三间普通房依次有 3、4、5 名守卫，存活时门锁住，最后一人倒下立即开启，距出口小于 1.25 米进入遗物选择。|T02 T18|V2 P2|
47: |R15|每次过门给两件不同遗物，选一件带入下一室，不能跳房。击倒全部 12 名守卫和烬王后显示胜利。|T06 T18 bot|P2 P3|
48: |R16|烬王 360 生命，初始阶段 I，首次进入 ≤66% 和 ≤33% 时各触发一次。一次大额伤害跨两阈值须记两阶段，只演出一次。|T20 bot|C5 P3|
49: |R17|每轮落石数量与阶段相同。预警 72 帧即 1.2 秒，半径 2.2 米，边界受击，超出 0.001 米无伤，基础伤害 32。|T21|C5|
50: |R18|暂停期间不推进帧、冷却或伤害。死亡停止战斗，原种子重开恢复初始状态，也可自行改种子。|T19 T22|C6|
51: |R19|键鼠和触屏均可移动、挥剑、冲刺和暂停，正常时钟下能击倒守卫。提供输入接口及手动时钟下的 step(frames)。|T03 T23 T24|V3 F4|
52: |R20|提供来源、许可、试玩方案、100 分布尔评分表和 24 项测试。20 条需求双向可查。参考版自动得分 100，故障副本低于 85，外部请求均为 0。|trace rights offline|P4|
```

### 2.7 requirements.md L56：验收原文与 R 编号的反查

```text
56: `node tests/verify-package.mjs --trace --rights` 读上表，检查重复、缺号和无对应项的编号，在 `evidence/verification.json` 生成 `byRequirement`、`byTest` 和 `byRubric` 三个索引。安装依赖前即可执行。验收原文第 1 条看 R01、R02，第 2 条看 R03 至 R19，第 3、4、5 条结合 R20、索引、试玩记录、故障对照和许可原件检查。
```

### 2.8 DESIGN.md L24：固定步长与暂停规则

```text
24: 地图、金属碎片与遗物抽取、场景装饰各有用途独立的随机序列。碎片和遗物共享同一个游戏掉落流，每次击杀消耗一次，二选一抽样不放回。渲染火星、残片或重排界面不消耗掉落随机数。固定步长 1/60 秒，单次画面间隔最多补 0.25 秒。窗口失焦时，实时模式会在战斗中暂停。暂停、遗物选择和终局均不推进逻辑帧。
```

### 2.9 evidence/SHA256SUMS：前 3 条（共 85 条；清单自身不在列表内，见 README.md L64）

```text
1: e6088a94a2398869c4fd3cd8b60e4812ae83f7771aa1725cacfcda101fb3b795  .gitignore
2: af185bd83f4ec35a7cda399f8349d8e32d0913f81924d9f829466a987c938921  .nvmrc
3: 7c60ee8129c7885a912454d1a980fa8009d1637e70e56802b6ee7ca490735592  DESIGN.md
```

`evidence/SHA256SUMS` 自身 SHA-256：`1e1e21fa355c621ed5719e43a2034b4a48882e4b7e7748b9bcdf556b68ff98b8`（7663 字节）

## 3. AC1–AC5 对应关系

| 验收项（requirements.md 行号） | 对应文件/位置 | 本次复核与包内核对点 |
|---|---|---|
| AC1 完整题：原始需求、起始工程/素材、运行环境、参考成品（L19） | requirements.md L3–L17 原始交办、L25–L29 题目；README.md L18–L27 交付目录；`starter/`、`assets/`、`workspace/`、`play.html` | R01、R02（L33–L34）；`files`、`starter`、`offline` 检查；verify-package 输出 `24/24 named files and 32 supporting files verified` |
| AC2 参考工程能在所述环境运行，游戏可玩、任务可验收（L20） | README.md L3–L16 操作与目标、L31–L54 复跑、L62–L69 判读；`tests/gameplay.spec.js`（T01–T24）、`evidence/bot-playtest.json`、`keyboard.json`、`touch.json`、`views.json` | R03–R19（L35–L51）；`node tests/verify-package.mjs --trace --rights` 退出码 0；`20/20 requirements, 24/24 tests, 17 rubric items`；`play.html` 564,693 字节离线单页 |
| AC3 至少一种验收材料（可执行测试或 Agent 试玩含 rubric），两种更佳（L21） | `tests/gameplay.spec.js`（24 项测试）；`rubric/playtest-rubric.json`（17 项）；`docs/agent-playtest.md`；`evidence/playtest-results.json` | R20（L52）；`24/24 tests` 与 `17 rubric items`；两种材料齐备 |
| AC4 每项验收对应原始需求，有明确达标条件（L22） | requirements.md L31–L52（R01–R20 达标表）、L56 反查；`evidence/verification.json`（`byRequirement`/`byTest`/`byRubric`） | `20/20 requirements, 24/24 tests, 17 rubric items, both directions` |
| AC5 附工程与素材来源及授权说明（L23） | SOURCES.md L9–L16 来源表、L22–L28 第三方依赖与许可；`LICENSE`；`THIRD_PARTY_LICENSES.md`；`licenses/` | `Rights scan: 16 files, 0 findings`；原创代码 MIT、原创素材 CC0-1.0（SOURCES.md L9–L16） |

## 4. 本次独立复核摘要

- 干净解包副本：86 个文件；原始交付解包未改动。
- `evidence/SHA256SUMS`：85 条，85 条匹配，0 条不匹配，`bad=[]`（清单自身除外，见 README.md L62–L69）。
- `node tests/verify-package.mjs --trace --rights`：退出码 0；输出 `20/20 requirements, 24/24 tests, 17 rubric items, both directions`、`Rights scan: 16 files, 0 findings`、`24/24 named files and 32 supporting files verified`。
- 包内 `evidence/score.json`：`total=100`，`threshold=85`，`pass=true`。
- 包内 `evidence/mutation.json`：`baseline=100`；故障版 `total=68`（<85）、`pass=false`；24 项测试通过 20 项，失败 `T08, T09, T11, T21`。

