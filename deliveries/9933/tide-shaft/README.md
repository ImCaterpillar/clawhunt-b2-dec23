# 深井浮台 · Tide Shaft

本包是 #9933 的本地交付候选，包含原创需求、起始工程、三张输入板、三关 JSON、Canvas 参考成品、35 条 rubric 和离线复验脚本。主成品不调用网络服务，打开 `app/index.html` 即可试玩。

## 目录

- `TASK.md` 保存三轮原始需求和困难来源
- `requirements.md` 是运动、潮位、氧气、载重与闯关契约
- `starter/` 是只绘制基础场景的受测者起始工程
- `assets/` 含 1280×720 参考板、关卡 JSON 和 schema
- `app/` 是完整 Canvas 2D 参考成品
- `rubric/` 以视觉 20、功能 60、定量 20 逐条判定
- `tools/static.py` 和 `tools/e2e.mjs` 做静态与浏览器复验

## 运行

```sh
python3 -m http.server 4173 --directory app
# 浏览器打开 http://127.0.0.1:4173/index.html
```

无联网依赖。复验需要 Node.js 20.18.1、Google Chrome 和外部安装的 Playwright 1.49.0，包中不带二进制或 node_modules。

```sh
python3 tools/static.py
node tests/rules.cjs
node app/src/replay.js --seed=20261226 --steps=7200
PLAYWRIGHT_MODULE=/absolute/path/to/playwright/index.js PORT=4173 python3 run_tests.py
```

复验记录写入 `evidence/`。其中浏览器截图和回放属于本机复验事实，不能描述成客户现场数据。
