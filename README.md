# dsh-theme-gruvbox

给 DeepSeek Harness 的 Gruvbox 暖色复古主题。Gruvbox 是 2012 年 Vim 社区的配色，底色偏暖，强调色是橙、黄、红、绿。

## 特性

- 4 个暗色档：Dark Hard / Dark Medium / Dark Soft / Material Soft
- 设置页切换，选择存本地
- 语法高亮独立选项：跟随主题 / DSH 默认 / Gruvbox 经典 / Gruvbox Material
- Ctrl + / Ctrl − 调字体不会回退
- 输入框和聊天框保持 DSH 默认；代码块、文件编辑卡片按主题背景加深一档
- 纯 CSS 变量 + 静态样式，无动画、无模糊

## 安装

在 DSH 插件管理器里把本目录作为 bundle 安装（`install_bundle`），刷新页面。本地使用不需要打包。

## 使用

设置 → Gruvbox 主题，点色卡切换；「跟随内置主题」可以退回 DSH 自带的浅色/深色/跟随系统。

## 说明

- 第三方主题不进入 DSH 内置设置入口，切换在插件自己的设置分区。
- 在 DSH 内置「外观」里切浅色/深色会覆盖 Gruvbox，点色卡可以回来。
- 输入框/聊天框用 DSH 默认色；代码块与文件编辑卡片用当前档背景混黑，比背景深一档。
- 终端选中色保持 DSH / xterm 默认。
- light 档已移除（多处偏白）。

## 版本记录

- `f3b1d8c` 初始版
- `ada27bc` 输入框亮、代码块深
- `3a9f679` Medium/Soft 加深
- `7226ec0` 回到最初组件默认
- `e2d3426` 只提亮代码区
- `8d0427c` 代码区加深、文件卡片对齐
- `c597417` 代码块/卡片最终加深
- `3d7a0f9` 设置页/面板/嵌套面加深

详见 [docs/DETAIL.md](docs/DETAIL.md)。

## English

Gruvbox warm retro themes for DeepSeek Harness: four dark variants, a Settings switcher, independent syntax-highlight options, and a Ctrl +/- font-resize guard. The composer keeps the DSH default surface; code blocks and file-edit cards are mixed slightly darker than the theme background. Alias-token only; static CSS; no animation or blur. Install this directory as a bundle and refresh the page. See `docs/DETAIL.md` for the palette and limits.
