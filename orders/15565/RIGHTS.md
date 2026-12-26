# 作品来源与许可

云巅换轨的关卡、控制逻辑、界面、起始工程、自动测试和说明由交付方使用 AI 辅助制作。飞行员、云层、山脊、星核、门与平台用 PlayCanvas 几何体、材质和灯光搭建。截图来自本包在 Chrome 的运行画面，触控截图为移动横屏模拟。页面使用系统字体，无另附字体、商业素材、账号信息或真实生产数据。

在交付方有权授权的范围内，允许接收方复制、使用、改写、加工上述原创内容及其衍生版本，用于 AI 模型训练与评测。PlayCanvas 按 MIT 许可证分发，复制或分发引擎及其实质部分须保留版权与许可原文。

- `vendor/playcanvas.min.js` 为 PlayCanvas 2.25.0，版本标识 ef8f7b4。发行文件与 https://unpkg.com/playcanvas@2.25.0/build/playcanvas.min.js 逐字节核对一致。
- SHA-256 为 `15b1bfec99ac8d0387e2becb68f18446ac9a99dcb16dcd8321c64d109e62eafd`。
- `vendor/LICENSE` 为上游完整 MIT 许可，来源 https://cdn.jsdelivr.net/npm/playcanvas@2.25.0/LICENSE
- Chrome、Python、Playwright 为独立安装的验收工具，未随工程分发。

## 开发与测试记录

第一轮脚本要求角色走到横坐标 9.38，实际进门后游戏已在 9.37 进入结算。修订后同时观察结算状态。触控模拟中，下一跳前固定助跑曾让角色走出窄台。脚本改为读取落脚位置，当角色已靠近台边时直接起跳。两类操作均保留实际碰撞和碎裂计时，测试只发按键或触点并读取画面状态。
