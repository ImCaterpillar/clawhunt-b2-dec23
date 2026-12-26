# 云巅换轨 · SKY SWITCH

解压后保留目录关系。出题时提供 `BRIEF.md`、`start/`、`vendor/` 和 `RIGHTS.md`。在支持 WebGL 2 的 Chrome 中打开 `start/index.html`，可以左右移动方块。打开 `game/index.html` 可玩完整两段。引擎已随包附上，两页都可以离线启动。

## 走法

点开场按钮或按回车开始。按住 →，在白台右端前约一个身位跳向青台。拿到第一枚星核后，靠近台边跳起，在空中按 C 切橙色，按 D 补一段冲刺。下一跳再切青色，碰到第二枚星核后跳到白台进门。第二段从橙色开始，彩台会碎裂。先在白台换成橙色，后面三跳每次都在离台后换色。途中按 P 暂停，R 从本段起点重来。

触屏建议横屏，用左手按住右箭头，右手点跳跃、换色与冲刺。可以先在白台试跳。冲刺方向取当前面向，落地后才补充。若要从手机访问本机文件，可在解压目录运行 `python3 -m http.server 8080`，从同一局域网浏览器访问该电脑的 8080 端口下的 `game/`。本次触控记录来自 Chrome 移动视口模拟。

## 自动验收

游戏运行无需安装 Python。测试使用 macOS、Python 3.12.14、Playwright 1.65.1、Google Chrome 159.0.8154.113。首次安装测试依赖需要网络，跑游戏时浏览器上下文设为离线。请在装有桌面 Google Chrome 的机器上，从解压目录执行以下命令。

```sh
python3.12 -m venv .venv
.venv/bin/python -m pip install playwright==1.65.1
.venv/bin/python test_game.py
```

测试用桌面键盘与 Chromium 触控事件分别跑两段，触控时按住方向并追加动作触点。测试在无头 Chrome 中启用 SwiftShader，以软件方式运行 WebGL。`checks/results.json` 保存两次的状态，包括踩错颜色、漏用冲刺、等待碎裂与通关重开。脚本按实际落点决定下一跳，横坐标随帧率略有差异。`checks/` 下同名文件会覆盖，比较前可先备份。更换浏览器或出现卡顿时，先按 `SCORE.md` 检查发生偏差的跳跃位置。
