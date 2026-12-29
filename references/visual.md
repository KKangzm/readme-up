# 封面与插画 / Visual brief

使用获准公开的项目插画、展示名、分类和编号。通过相对路径引用仓库内的成品。若没有合适的素材，先使用文字标题。不要把创作参考的来源、作者身份或本机目录复制到项目文档、示例或图片中。

## Art direction

- 白纸或冷黑底、细网格、稀疏的天蓝光晕。浅色 `#FFFFFF` / `#1A1A1A`，深色 `#111317` / `#EEF2F7`。统一使用 `#96C8FF`，辅色 `#E8F3FF`。左上角使用蓝点和通用标签 Agent Skill，项目名以粗体无衬线排版，底部有一道蓝色高亮。分类用小号疏排字，角落保留空心编号。
- Use one illustration to show a concrete project action. Preserve the original drawing, aspect ratio and negative space. Use a transparent background for new illustrations, thin black lines, white fill and restrained blue accents. Keep all labels in the layout layer. Retain the same palette in all projects.
- 附图沿用同一套文字、线宽、强调色和留白。操作截图保留真实 UI，标注置于外侧。已有插画承担主视觉时省略装饰性图标、状态墙和第二张大海报。

## Renderer

Use Node.js 18+ with `@napi-rs/canvas` available next to the script or via NODE_PATH. In a stock Codex desktop environment the module may already be bundled. Otherwise install it in an isolated tools directory, outside the target repository. The command writes or replaces **banner.png** and **banner-dark.png** only. Run this example from the README Up root. Review the temporary output before replacing existing artwork.

```powershell
$out = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
node scripts/banner.cjs docs/images/illustration.png "$out" "README Up" "Documentation" 04
```

Inspect both 1600 × 484 exports at about 880 and 360 CSS pixels. Protect the cat, hands and artwork from clipping. Adapt long titles into two lines if the fitted title becomes too small. Check the exported files for identifying labels and metadata before sharing.
