# 订单 #14278 · V1 定位、局部预览与校验摘要

- 交付版本：V1（内容未变，本次不重交整包）。
- 固定资产：GitHub Release `order-14278-bd70845ede`，资产 `order-14278.zip`；SHA-256 前 12 位 `bd70845ede`；本地留存包 SHA-256 `bd70845edefc7958ee4713123612868a2098149a2902bbfc5f7ba0fd08037e58`；大小 34,776,859 字节；解包后 117 个文件。
- 本页是 `care-evidence/14278/` 补充索引，不替代、不修改 V1 交付资产。
- 下列路径均相对 V1 包根目录；片段为实际文件原文（带行号）。

## 1. 可直接查看的局部预览（实际文件原文）

### 1.1 四镜切点：`assets/data/storyboard-cuts.json` L4-L11

```json
4:   "durationMs": 16000,
5:   "frames": 960,
6:   "probesMs": [900, 2700, 5400, 8100],
7:   "shots": [
8:     { "start": 0, "name": "四材分解", "tag": "壹", "referenceMs": 900, "file": "shot-01-exploded.svg" },
9:     { "start": 3600, "name": "格肩细部", "tag": "贰", "referenceMs": 5400, "file": "shot-02-shoulder-detail.svg" },
10:     { "start": 8000, "name": "循轴入榫", "tag": "叁", "referenceMs": 10000, "file": "shot-03-insertion.svg" },
11:     { "start": 12400, "name": "攒边合框", "tag": "肆", "referenceMs": 14500, "file": "shot-04-locked-frame.svg" }
```

### 1.2 四镜时间表：`README.md` L44-L51

```md
44: ## 播放和检查
45: 
46: | 书签 | 三维起点 | 静态稿画面 |
47: |---|---:|---:|
48: | 四材分解 | 0 秒 | 0.9 秒 |
49: | 格肩细部 | 3.6 秒 | 5.4 秒 |
50: | 循轴入榫 | 8 秒 | 10 秒 |
51: | 攒边合框 | 12.4 秒 | 14.5 秒 |
```

### 1.3 操作与检查点：`README.md` L7-L8

```md
7: 1. **开始播放**　开场停在四材分解图。若先看到软件渲染或兼容模式提示，点「启用三维」，再点播放键。已有三维画面时，直接点播放键。
8: 2. **跳到细部**　点「循轴入榫」从 8 秒的纵剖看起，把时间尺拖到 10 秒。四个榫头各已进入 45 毫米，还差 63 毫米合肩。点「攒边合框」，再拖到 14.5 秒，检查复原的眼口上壁、左前角接缝和 240 × 240 毫米外框。
```

## 2. 时间段与原始需求对应（补充）

- 总长 16 s（`storyboard-cuts.json` L4 `"durationMs": 16000`；`TASK.md` L11「到 16 秒停在成框画面」）。
- 四镜三维起点 0 / 3.6 / 8 / 12.4 s，静态稿时点 0.9 / 5.4 / 10 / 14.5 s（`storyboard-cuts.json` L8-L11；`README.md` L44-L51；`TASK.md` L11）。
- 10 s：入榫 45 mm、距合肩余 63 mm（`README.md` L8；`rubric/rubric.md` L12 记为 45.0/63.0 mm）；`TASK.md` L21 的区间为 36-72 mm，45 mm 在区间内。
- 14.5 s：外框 240 × 240 mm（`README.md` L8；`rubric/rubric.md` L31 记为 240 ± 0.5 mm；`requirements.md` L15 R09）。
- 2 mm 错位强行入榫须被拦住（`README.md` L72；`rubric/rubric.md` L21 F06），对应反例见运行记录。

## 3. 验收标准（AC）对应位置

| AC | V1 中的位置 | 说明 |
|---|---|---|
| AC1 | `TASK.md`（原始需求）、`requirements.md`（20 项对应）、`assets/keyframes/` 与 `assets/data/`（输入素材）、`preview.html` 与 `workspace/`（参考成品）、`rubric/rubric.md` 与 `rubric/rubric.json`（rubric） | 四部分同在一个 V1 包目录；`README.md` L13-L19 题包表；解包计 117 个文件 |
| AC2 | `preview.html`（离线单页）与 `workspace/`（完整 Vite 工程）；`requirements.md` L5-L26 R01-R20 逐条对应 | 干净环境步骤见 `README.md` L25-L38；本次独立复跑 `node rubric/verify.mjs --package .` exit 0 |
| AC3 | `rubric/rubric.md` L3、L7-L33（25 项，总分至少 85 且必过项全部通过）；`rubric/rubric.json` | 每项列判「是」条件与分值；`verify` 输出 `criteria: 25` |
| AC4 | `requirements.md` L5-L26（R01-R20，含实现/检查位置与判据编号）↔ `rubric/rubric.md` L7-L33（逐项对应 R 编号） | `verify` 输出 `requirements: 20, mapped: 20` |
| AC5 | `SOURCES.md`、`THIRD_PARTY_LICENSES.md`、`licenses/MIT.txt`、`licenses/CC0-1.0.txt`、`assets/data/rights.json`、`evidence/rights.json` | `README.md` L21-L23；本次 `node tests/audit-rights.mjs --root .` exit 0，total 116/116，issues []，negativeTests 32 全过 |

## 4. 随附截图（V1 `evidence/` 原样副本）

- `mobile-390-10000.png`：390×844，118,984 字节，SHA-256 `e8216103c4f63160283b3ee9ac90d9155135b6ec3797cc3f18ecdbb271a2a96c`（与 `evidence/browser.json` 记录一致）；`evidence/mobile.json` 对应记录 width=390、height=844、ms=10000、shot=3、canvasVisible=true、overflow=0。
- `mobile-390-14500.png`：390×844，100,896 字节，SHA-256 `dc0443b0a2c6c6053c3d6b11553b11e8b9bd292290639567ca4b41bf4e545cf5`（与 `evidence/browser.json` 记录一致）；`evidence/mobile.json` 对应记录 width=390、height=844、ms=14500、shot=4、canvasVisible=true、overflow=0。
- 选图说明：V1 的 `evidence/frame-10000.png`（900,994 字节）与 `evidence/frame-14500.png`（596,720 字节）体积较大；本目录选用同包窄屏截图 118,984 / 100,896 字节，均小于 300 KB，PNG 可解析。

## 5. 文件 SHA-256 摘要（V1 包内）

| 文件 | 字节数 | SHA-256 |
|---|---:|---|
| `README.md` | 11,279 | `7bef358f2e3a1a014a0b84d7cb9b91195977fa235c5fd9a32300918c8cc381ac` |
| `TASK.md` | 5,100 | `5eac8523c04708746db9a4c2e2bf911cc922237f67d895d721057a076e354300` |
| `requirements.md` | 6,123 | `014b9f31bbe7c9156a2018f6f206535d71967275ae110236f6769780be7ef694` |
| `assets/data/storyboard-cuts.json` | 603 | `bfa85f9c1bdb67e10467e3fce8e95051f8a787d891b6f3ba39d7ca21eed603a1` |
| `rubric/rubric.md` | 5,849 | `4509df094a5eb9657afb756c8293ba0789a358302c3b3d03bd68fc74e798a0bb` |
| `rubric/rubric.json` | 7,827 | `fae47dcdf23086129ea0be8a76f5be6905bfbafc7452cd091eca362f5cd5751c` |
| `preview.html` | 665,638 | `e71f20ce927a57d1c3b8ae105210fa8fec0ea20173afc156c42a8f92a738e21f` |
| `SOURCES.md` | 4,836 | `af521ed640a1a7cc881632a49b97b2064e260f8aae8a5d33e3ed739e6dffac8e` |
| `THIRD_PARTY_LICENSES.md` | 2,121 | `40ea3251f01ac2bb8d069de071240effe049749f87d0c5560832bb22df74eef6` |
| `assets/data/rights.json` | 2,648 | `8340c00311334850ba4b2a82c12867ede4a4f647770cb2a71aa5bc37f5c44868` |
| `evidence/rights.json` | 40,696 | `4d52ed826ad06c14bb274ec69d05ac45beab63f64fdbe0b677518da4acfd557f` |
| `evidence/joinery-results.json` | 35,123 | `6df78d9dbc8d8bdb899fd7a93565140805f13fd3a7e59548f47de88661323115` |
| `evidence/browser.json` | 5,591 | `0b59dda64dd43eb8a57498d2fdd9b456551ca1327df96dece9a5a93feaaf9b14` |
| `evidence/mobile.json` | 19,079 | `c78b24f0302eb43fbdec851adce06fa666b07a96a698c9523a3c6452e5dc4fee` |
| `evidence/mobile-390-10000.png` | 118,984 | `e8216103c4f63160283b3ee9ac90d9155135b6ec3797cc3f18ecdbb271a2a96c` |
| `evidence/mobile-390-14500.png` | 100,896 | `dc0443b0a2c6c6053c3d6b11553b11e8b9bd292290639567ca4b41bf4e545cf5` |

说明：上表为 V1 包内文件的原样哈希；`order-14278.zip` 的 SHA-256 见页首（前 12 位 `bd70845ede`）。
