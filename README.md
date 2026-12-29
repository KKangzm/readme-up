<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.png">
    <img src="docs/images/banner.png" width="100%" alt="README Up">
  </picture>
</h1>

<p align="center"><strong>把仓库整理成中英文项目首页，生成明暗两套封面，检查链接和示例命令。</strong></p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a>
  &nbsp;&nbsp; / &nbsp;&nbsp;
  <a href="#start">快速开始</a> · <a href="#cover">制作封面</a> · <a href="#check">检查文档</a>
</p>

<a id="start"></a>

## 快速开始

将完整的 `readme-up/` 目录交给支持 Skill 的助手，或让助手读取 [SKILL.md](SKILL.md)。打开需要整理的仓库，先试一次只读检查。

> 使用 $readme-up，只评审，不修改文件。对照仓库入口、安装包和示例，找出新用户第一次使用时会卡住的步骤。列出中英文内容不一致的地方，附上依据和建议改法。

确认方向后，再让助手写入文件。

> 使用 $readme-up，用仓库内可公开的素材整理当前项目的 README。保留中文首页，补齐英文版，生成明暗封面。把最短可用示例放在前面，保留原有的升级步骤和限制。检查链接及命令，完成后不要提交。

| 交付物 | 默认位置 |
| --- | --- |
| 可互相切换的中英文首页 | [README.md](README.md) · [README.en.md](README.en.md) |
| 跟随主题切换的封面 | [浅色](docs/images/banner.png) · [深色](docs/images/banner-dark.png) |
| 可选的长教程 | `docs/guide.md` · `docs/guide.en.md`，按需拆分 |

这份 README 本身就是一个样例。项目已有语言命名约定时可以沿用。

<a id="cover"></a>

## 制作封面

[封面生成器](scripts/banner.cjs) 把插画、项目名、分类和编号排成两张 **1600 × 484** 的 PNG。它使用现有插画，标题和蓝色高亮由脚本排版。为新项目准备一张透明背景的横向插画，建议比例 3∶2。

在本项目根目录运行以下示例。需要 Node.js 18+ 和 `@napi-rs/canvas`。如果当前环境已经有这个模块，可跳过安装命令。否则在独立工具目录安装，避免改动目标仓库的依赖。

```powershell
$tools = Join-Path $env:TEMP 'readme-up-tools'
npm install --prefix "$tools" @napi-rs/canvas
$env:NODE_PATH = Join-Path $tools 'node_modules'
```

用本页的[原始插画](docs/images/illustration.png)试排，在新的临时目录里查看结果。

```powershell
$out = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
node scripts/banner.cjs docs/images/illustration.png "$out" "README Up" "Documentation" 04
Get-ChildItem -LiteralPath $out
```

确认 `banner.png` 和 `banner-dark.png` 里的标题、插画和边距后，再放入目标仓库的 `docs/images/`。直接指定已有目录时，生成器会覆盖这两个同名文件。

<a id="check"></a>

## 检查文档

使用 Python 3.10+ 标准库，在本项目根目录运行[检查脚本](scripts/check.py)。第一条检查本页，第二条演示如何明确指定语言对，任选其一。检查过程只读。

```powershell
python scripts/check.py .
python scripts/check.py . --pair README.md README.en.md
```

将 `.` 换成目标仓库路径即可检查其他项目。默认检查两份 README，发现默认命名的指南时也会检查。自定义模式可以重复传入 `--pair`，列出每一组文件。

- **通过**。本仓库预期显示 `1 pair(s), 0 problem(s)`。
- **发现问题**。根据文件名排查相对路径及大小写、语言切换、章节锚点、图片引用或可执行代码块的差异。脚本会返回非零退出码。
- **仍需人工确认**。脚本不会运行文档里的命令、访问远程链接或判断翻译是否准确。发布前还需查看实际渲染效果，并验证示例能否复现。

[视觉规范](references/visual.md) · [双语模板与参考来源](references/layout.md) · [Skill 工作流](SKILL.md)
