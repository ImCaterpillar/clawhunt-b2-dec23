# #18777 GPT-6.3 Astra clean-room trial supplement

本目录保留真实试做回执。模型为 `gpt-6.3-astra`，未使用本地小模型或外部 API。输入仅含题面、starter workspace、公开 rubric 与公开 assets。

试做产生了 reference/alternate 代码，二者各自本地回放 100/100。试做自身的 starter 回放也记录为 100/100，原因是模型在工作区中直接改写了 starter 实现，这一回执不能当作“未修改 starter 的模型盲测”。模型生成的 mutation suite 没有拒绝全部变异，故本试做单独不构成完整验收。

最终题包的独立 verifier 已重新运行并单独记录在父目录 `evidence/` 和 Windows Compose 补充回放中，最终 10 个变异均低于 60 分并 `all_rejected=true`。
