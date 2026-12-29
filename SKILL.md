---
name: readme-up
description: "创建、重排、审查或同步中英文 GitHub README，使用可公开的项目插画生成浅色与深色封面。Use for bilingual repository READMEs, documentation refreshes, light and dark covers and onboarding audits."
---

# README Up · 双语项目首页

## 先对照仓库 / Inspect the repository

- 确认目标仓库、工作区改动、文档约定与交付范围。只评审时列出有文件依据的发现，勿改写。按用户要求选择完整设计、局部修订或翻译。
- Compare the existing README, SKILL.md, entry points, manifests, packaging lists and actual archive contents. Record the shortest reproducible task, inputs, success signal, prerequisites, limitations and actions that overwrite user work. Distinguish a source checkout from a downloadable bundle.
- 核实名称、命令、依赖和示例路径。没有证据时省略版本徽章、许可证、运行结果、支持平台和下载链接。保留有效的旧链接、迁移说明和手工操作路径，外部指向的章节改名时保留锚点。

## 设计与写作 / Design and write

1. Read [the visual brief](references/visual.md) for any cover, icon, screenshot treatment or diagram. Use the provided renderer with approved artwork. Keep published assets in the target repository and reference them with relative paths.
2. 根据[双语模板](references/layout.md)撰写。已有中文仓库默认 `README.md` 为简体中文，`README.en.md` 为英文，保留已有语言约定。导航互链，两版共用插画、锚点 ID 和可运行命令。翻译操作含义，保留真实按钮、路径、枚举与输出名。
3. Start with the reader's first useful result. For a Skill, show a copyable prompt, what it reads or changes and where to look for the result. For tools with several routes, map task → entry point → prerequisites. Put longer tutorials into linked guides in both languages. Update in-repo links after moving text. Leave packaging and runtime code alone unless requested.
4. 有真实产物时优先展示，可配可运行的最小样例。区分封面插画、示例数据、模拟器结果和真实产品截图。截图使用获准展示的内容，检查账号和工作区信息。没有截图时用可复现的操作和预期结果。

## 验证 / Verify

Run `python "<skill>/scripts/check.py" "<repo>"` with Python 3.10+. For another naming convention pass `--pair README.md README.zh-CN.md` and repeat `--pair` for each guide pair. The default also checks docs/guide.md and docs/guide.en.md when present. This is a local check for the template's links, explicit anchors, images and fenced commands. It cannot validate translation quality, remote URLs or host behavior.

发布前检查 README、示例、脚本、图片文字与元数据、分发包。不要将私有参考资料的地址、源文件名、本机路径、个人署名或联系方式带入产物。保留必要的许可证与第三方归属说明。

逐条核对中英文数字、必要条件、限制和副作用。检查完整仓库和发布包分别能用哪些步骤。运行可行的离线示例，查看宽屏和窄屏排版、明暗主题、图片可读性与 Git 差异。报告改动、未验证项及可直接打开的预览。未经要求不发布或推送。
