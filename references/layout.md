# 双语首页 / Paired homepages

使用同一个展示名、示例、主题图片及章节 ID。中文首页示意如下。将示例项目的名称、功能、限制和链接替换成仓库中实际可用的内容。英文版把语言链接换回 `README.md`，长文指向 `guide.en.md`。如无长文就移除该链接。

```html
<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.png">
    <img src="docs/images/banner.png" width="100%" alt="Web2Figma">
  </picture>
</h1>

<p align="center"><strong>把网页变成可编辑的 Figma 画板，用 AI 批量改图层，或从代码同步组件库。</strong></p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a>
  &nbsp;&nbsp; / &nbsp;&nbsp;
  <a href="#start">快速开始</a> · <a href="docs/guide.md">完整指南</a>
</p>
```

```html
<p align="center"><strong>Turn web pages into editable Figma frames, batch-edit layers with AI, or sync components from code.</strong></p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong>
  &nbsp;&nbsp; / &nbsp;&nbsp;
  <a href="#start">Quick start</a> · <a href="docs/guide.en.md">Full guide</a>
</p>
```

| 中文 | English | What belongs here |
| --- | --- | --- |
| 你想做什么？ | What do you want to do? | A few distinct tasks and prerequisites. Omit for one obvious path. |
| 快速开始 | Quick start | `<a id="start"></a>` on its own line, blank line, heading, install, smallest action and expected result. |
| 使用示例 | Examples | Inputs, one prompt or command, where to find the result. Specify whether it edits anything. |
| 继续使用 | Further reading | Link the complete tutorial, troubleshooting, SKILL.md and existing maintainer references. Flag Chinese-only source material. |

For the English version, keep Chinese UI labels next to a plain English explanation. Use identical executable code blocks without localized comments. Give each long section an explicit short ASCII anchor. Preserve user-facing warnings next to the step that needs them. Avoid duplicate titles, decorative badges, invented benchmarks and boilerplate licensing.

## 方法来源 / Further reading

Independent synthesis of [README Design](https://github.com/Just-Agent/README-Design-Skill) for opening layout, [Atlas](https://github.com/chromoany/readme-atlas) for distribution checks, [README Generator](https://github.com/geekjourneyx/readme-generator) for concise Chinese, [Create README](https://github.com/nawawwow/skills/tree/main/skills/create-readme) for checks, [README Beautifier](https://github.com/Hyhyhyyy/README-beautifier2.0) for repository artwork and [Showcase Screenshot](https://github.com/Harzva/ReadmeShowcaseScreenshot-Skill) for real outputs. No external skill is required.
