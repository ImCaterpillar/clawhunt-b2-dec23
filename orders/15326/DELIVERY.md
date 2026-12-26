# 星桥跃迁 · 运行与复查

直接在 Chrome 打开 `reference/index.html?seed=0`。如果从文件管理器打开，先双击 `reference/index.html`，再在地址末尾加 `?seed=0`。换成 1、2 试玩另外两条航线。无需联网或构建。`starter/index.html` 是独立起始画布，参考版的动作和绘制在 `reference/bridge.js`。开发题目和规则见 `requirements.md`，独立试玩见 `play_rubric.md`。

实测 macOS、Chrome 159.0.8154.113、Node.js 24.24.0、playwright-core 1.56.1。测试需安装桌面 Chrome。解压后在副本根目录执行下列命令，首次安装驱动需要联网。先核对随包清单，测试将刷新副本中的截图与结果。

```sh
shasum -a 256 -c evidence/SHA256SUMS
npm install --no-save --no-package-lock playwright-core@1.56.1
node tests/run.cjs
```

`evidence/results.json` 保存每次操作序列、17 个落点、浏览器信息、终局和失败检查。`bridge` 与 `win` 图片分别展示第一条航线的折返和终局。运行结果中 width 为 390 的页面使用模拟触屏点击，1180 使用键盘。每局从页面初始状态开始。
