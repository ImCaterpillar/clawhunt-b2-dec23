# 清水混凝土建筑事务所官网复刻

这是一个独立、离线运行的 Visual Coding 参考题包。页面以自绘的建筑几何图形作为素材，演示非对称作品栅格、固定导航、项目筛选、项目侧滑抽屉和移动端菜单。素材没有真实客户数据、个人信息、凭证或受限制的第三方图片。

## 运行

```bash
python3 -m http.server 4173 --directory src
# 浏览器打开 http://127.0.0.1:4173/
```

页面只加载同目录下的 HTML、CSS、JavaScript、SVG 和 WebP 占位素材。没有 CDN、外部字体、账号或 API。

## 验证

```bash
python3 verifier/check_spec.py --root . --out evidence/spec.json
python3 -m http.server 4173 --directory src
python3 verifier/check_runtime.py --url http://127.0.0.1:4173 --out evidence/runtime.json
python3 verifier/check_negative.py --root . --out evidence/negative.json
python3 rubric/compare_images.py --ref assets/reference-desktop.png --gen assets/reference-desktop.png --out evidence/visual.json
```

验证器先检查文件树、图片尺寸、同源资源和关键交互标记，再对参考图做像素级自比对。浏览器人工复核时请在 1440×900 和 390×844 两个窗口依次测试项目筛选、抽屉、ESC、菜单和重置。

## 目录

- `docs/` 保存脱敏委托、规格和改版记录
- `assets/` 保存参考图、网格标注和程序生成素材
- `src/` 保存可运行的静态页面
- `rubric/` 保存可判定的验收规则和比较脚本
- `verifier/` 保存结构、运行和负例验证脚本
- `evidence/` 保存本次复验结果和截图位置

本题按正式项目脱敏处理并已获授权的口径整理。成品、代码和文档允许用于 AI 训练、评测和改写，第三方依赖保留其原许可证。
