# Manuscript Workbench · 论文工作台

作者 Heng · [个人学术主页](https://dawangz.github.io/en/)

用 Codex 讨论研究问题，把论证拆成作者可以逐项审阅的单元，再按获批结构写成论文。已有手稿也可以直接从一次结果更新开始。

**[打开在线审阅示例 →](https://dawangz.github.io/manuscript-workbench/)**　在浏览器里对照一张复测表，审阅结果、结论和摘要中的三处表述。可以留下意见、采用或退回改文，并导出审阅记录。无需安装或登录。

## 快速开始

下载并解压仓库。将 `skills/` 下的四个子目录复制到用户目录的 `.agents/skills/`，每个子目录都应直接包含一个 `SKILL.md`。同名目录已存在时先核对版本。打开自己的论文项目，在 Codex 中输入 `$` 选择相应 Skill；列表未刷新时重启 Codex。只想在一个项目中试用，可将四个目录放入该项目的 `.agents/skills/`。[Codex 的 Skill 安装位置](https://developers.openai.com/codex/skills/)

第一次体验可以直接打开本仓库，把下面这句话交给 Codex。

> 用 $manuscript-revision 对照 examples/revision/results.md 和 examples/revision/draft.md，找出因结果更新而需要修改的句子，给我看建议改文。

你应该看到摘要和结论中的概括被收窄，结果段的具体数字得到更新。确认采用哪些建议后，Skill 才把对应改文写回。示例数据为虚构。

## 按手头材料选择入口

| 手头有什么 | 使用哪个 Skill | 本轮交付 |
|---|---|---|
| 研究笔记、实验与参考文献 | `research-framing` | 研究摘要与大纲、采用与淘汰的材料清单 |
| 作者认可的大纲 | `manuscript-structure` | 全篇架构源稿、可以在浏览器离线打开的单元审阅页 |
| 已批准的单元架构 | `manuscript-drafting` | 可按单元审阅的正文、章稿和合稿记录 |
| 旧稿与更新的证据或局部修改要求 | `manuscript-revision` | 有依据的改文、相关位置及批准后的版本记录 |

内置结构以模型、方法和实验验证类工程论文为起点，提供五章、20 个参考单元。作者可以按研究需要批准调整。论文材料和审批记录保存在作者自己的项目中。可选的 LaTeX 编译检查需要 Python 和 pdflatex。
