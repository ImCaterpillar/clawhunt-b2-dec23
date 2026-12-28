# ClawHunt #14202 交付说明

本目录对应一份独立、离线运行的 Visual Coding 参考题包。题面、实现、验收规则、运行验证和来源说明均保留在 `arch-studio-clone/`。

来源按正式项目脱敏处理并已获授权。素材为原创或合成，未包含真实客户数据、个人隐私、凭证或生产系统接入。

## 验收复核

在本机复核版中，根入口 `run_tests.py` 已通过。结构检查、运行检查、负例检查和交互 smoke 均通过。浏览器运行仅加载同目录资源，未发现外部请求。

视觉文件存在并有尺寸检查。仓库公开前仍应由交付方按原题要求做一次人工视觉复开，不能把结构或自比对结果当作客户人工验收。

## 运行

```bash
python3 -m http.server 4173 --directory arch-studio-clone/src
# 浏览器打开 http://127.0.0.1:4173/
python3 arch-studio-clone/run_tests.py
```

ZIP 与 SHA-256 清单位于本目录根部。
