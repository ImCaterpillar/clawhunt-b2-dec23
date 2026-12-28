# ClawHunt #9933 本地交付包

题目：B1 Visual Coding 网页游戏·平台跳跃·困难。

本目录保留同目录题面、输入素材、可运行参考成品、rubric、独立复验和复验记录。内容基于正式项目脱敏处理并已获得授权，示例数据和素材为原创或合成。

## 本地复验

```bash
python3 run_tests.py
```

已记录的本机结果包括 13 条规则测试通过、三关固定路线完成、7200 步固定种子回放、桌面和 390×844 窄屏浏览器无页面错误且无外网请求。

## 文件入口

- `TASK.md` 和 `BRIEF.md` 是题面与交付说明
- `tide-shaft/` 是完整题包
- `tide-shaft/run_tests.py` 是题包内复验入口
- `tide-shaft/evidence/` 保存路线、回放、哈希和浏览器证据
- `delivery-supplement/9933-tide-shaft-final-150421.zip` 是封装包
- `delivery-supplement/9933-delivery-audit.md` 记录当前审计范围和待核项

## 当前状态

这是待平台提交的公开仓库 staging。平台交付回执和正式公网下载地址尚未写入，不能把该目录称为平台已验收。

ZIP SHA-256：`af10b5cacee941880f7e0f6c155d08eb0a4846cf1c313d79c434c3475356d125`
