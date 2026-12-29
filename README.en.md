<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.png">
    <img src="docs/images/banner.png" width="100%" alt="README Up">
  </picture>
</h1>

<p align="center"><strong>Build bilingual GitHub READMEs with light and dark covers, then check links and example commands.</strong></p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong>
  &nbsp;&nbsp; / &nbsp;&nbsp;
  <a href="#start">Quick start</a> · <a href="#cover">Covers</a> · <a href="#check">Validation</a>
</p>

<a id="start"></a>

## Quick start

Load the full `readme-up/` folder in a skill-aware assistant, or point it to [SKILL.md](SKILL.md). Open the repository you want to improve and start with a read-only review.

> Use $readme-up to review this repository without editing files. Check its entry points, package contents and examples. Identify where a first-time user might get stuck. Cite evidence for differences between the Chinese and English pages and suggest fixes.

Once you have chosen a direction, ask the assistant to make the edits.

> Use $readme-up to redesign this repository’s README using artwork approved for public use from this repository. Keep Chinese as the default, add English and generate light and dark covers. Put the shortest working example first. Preserve upgrade steps and limitations, check links and commands, and leave the changes uncommitted.

| Output | Default location |
| --- | --- |
| Linked Chinese and English homepages | [README.md](README.md) · [README.en.md](README.en.md) |
| Covers that follow the reader’s theme | [Light](docs/images/banner.png) · [Dark](docs/images/banner-dark.png) |
| Optional long-form guides | `docs/guide.md` · `docs/guide.en.md` when needed |

This README doubles as a working example. Existing repositories can keep their language naming conventions.

<a id="cover"></a>

## Render the covers

The [cover renderer](scripts/banner.cjs) combines an existing illustration, title, category and index into two **1600 × 484** PNGs. It typesets the title and draws the blue highlight. For a new project, supply a transparent landscape illustration, ideally at 3∶2.

Run this example from the README Up root. It needs Node.js 18+ and `@napi-rs/canvas`. Skip installation if the module is already available. Otherwise use a separate tools folder to keep dependencies out of the target repository.

```powershell
$tools = Join-Path $env:TEMP 'readme-up-tools'
npm install --prefix "$tools" @napi-rs/canvas
$env:NODE_PATH = Join-Path $tools 'node_modules'
```

Try the [source illustration](docs/images/illustration.png) from this page and inspect both results in a new temporary folder.

```powershell
$out = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
node scripts/banner.cjs docs/images/illustration.png "$out" "README Up" "Documentation" 04
Get-ChildItem -LiteralPath $out
```

Check the title, illustration and margins in `banner.png` and `banner-dark.png` before placing them in the target repository’s `docs/images/`. Rendering directly into an existing directory replaces files with those names.

<a id="check"></a>

## Validate the documents

Run the [read-only checker](scripts/check.py) from this project’s root with Python 3.10+ and its standard library. The first command checks this page. The second shows how to specify a language pair explicitly. Either is sufficient.

```powershell
python scripts/check.py .
python scripts/check.py . --pair README.md README.en.md
```

Replace `.` with another repository path to check it. Defaults cover both READMEs and the standard guide pair when present. In custom mode, repeat `--pair` for each pair you want checked.

- **Success.** This repository should report `1 pair(s), 0 problem(s)`.
- **Problems.** Follow the filenames to check relative paths and case, language links, anchors, images and differences in executable code blocks. The script returns a nonzero exit code.
- **Manual checks.** The checker does not execute examples, visit remote links or assess translation quality. Review the rendered pages and run the examples separately before publishing.

[Visual brief](references/visual.md) · [Bilingual layout and sources](references/layout.md) · [Skill workflow](SKILL.md)
