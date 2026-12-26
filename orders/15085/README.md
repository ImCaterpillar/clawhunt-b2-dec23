# 逆潮信使 · TIDESHIFT

解压后保留目录关系。桌面 Chrome 打开 `game/index.html` 可直接玩，打开 `starter/index.html` 可从横向移动起步。开发题见 `TASK.md`，交给答题者时提供该文件、`starter/`、`ui.css`、`vendor/` 和 `SOURCES.md`。参考实现和测试留给验收方。

按回车开始，按住 → 向右跑。离红刺约半个跳跃距离时按空格，落地再按 X。翻转后要让脚落在顶板上，按空格会向下跳。靠近顶板右端时再按 X。第二关先看悬空晶核的位置，太早翻转会从它左侧经过。第三关观察红刺摆动后再起跳。按 ← 可以折返。P 暂停，R 重试本关，结算页按回车继续。右上角可关闭音效。

## 复跑

实测用 macOS、Python 3.12.14、Playwright 1.65.1 和本机桌面版 Google Chrome，具体浏览器版本记在 `evidence/checks.json`。运行游戏只需浏览器。自动验收需要 Python 和已安装的 Chrome，在本目录执行以下命令。安装测试依赖时需要网络，测试过程读取本地文件。

```sh
python3.12 -m venv .venv
.venv/bin/python -m pip install playwright==1.65.1
.venv/bin/python verify.py
```

脚本会覆盖 `evidence/` 下的同名记录，需保留初次结果时先复制工程。它打开两个独立页面，按画面坐标触发键盘事件，通过只读的 `#stage` 状态快照核对结果。浏览器使用实际帧循环，落点允许有数像素差异。失败时断言给出动作或超时位置。成功时两组 `rooms` 都依次显示 clear、clear、win，`errors` 为空。截图前缀用窗口宽度区分。人工复核按 `PLAYTEST.md` 执行。
