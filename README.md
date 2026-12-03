# dsh-theme-gruvbox

[![CI](https://github.com/newbeebird/dsh-theme-gruvbox/actions/workflows/ci.yml/badge.svg)](https://github.com/newbeebird/dsh-theme-gruvbox/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/newbeebird/dsh-theme-gruvbox)](https://github.com/newbeebird/dsh-theme-gruvbox/releases)
[![License](https://img.shields.io/github/license/newbeebird/dsh-theme-gruvbox)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.x-green)](https://github.com/newbeebird/dsh-theme-gruvbox)

给 DeepSeek Harness 的 Gruvbox 暖色复古主题。Gruvbox 是 2012 年 Vim 社区的配色，底色偏暖，强调色是橙、黄、红、绿。

![预览](docs/preview.png)

## 界面预览

按各档配色绘制的示意图，不是真实截屏：

| Dark Hard | Dark Medium |
|---|---|
| ![Dark Hard](docs/screenshots/dark-hard.png) | ![Dark Medium](docs/screenshots/dark-medium.png) |

| Dark Soft | Material Soft |
|---|---|
| ![Dark Soft](docs/screenshots/dark-soft.png) | ![Material Soft](docs/screenshots/material-soft.png) |

## 特性

- 4 个暗色档：Dark Hard / Dark Medium / Dark Soft / Material Soft
- 设置页切换，选择存本地
- 语法高亮独立选项：跟随主题 / DSH 默认 / Gruvbox 经典 / Gruvbox Material
- Ctrl + / Ctrl − 调字体不会回退
- 输入框和聊天框保持 DSH 默认；代码块、文件编辑卡片按主题背景加深一档
- 成本面板平价段绿色，峰时段保持原生橙
- 纯 CSS 变量 + 静态样式，无动画、无模糊

## 安装

### 从 Release（推荐）

1. 打开 [Releases](https://github.com/newbeebird/dsh-theme-gruvbox/releases)，下载最新的 `dsh-theme-gruvbox-*.zip`；
2. 解压；
3. 在 DSH 插件管理器里把解压出来的 `dsh-theme-gruvbox` 目录作为 bundle 安装（`install_bundle`）；
4. 刷新页面。

### 从源码

```sh
git clone https://github.com/newbeebird/dsh-theme-gruvbox.git
```

然后把仓库目录作为 bundle 安装，刷新页面。本地使用不需要打包。

## 使用

设置 → Gruvbox 主题，点色卡切换；「跟随内置主题」可以退回 DSH 自带的浅色/深色/跟随系统。

## 说明

- 第三方主题不进入 DSH 内置设置入口，切换在插件自己的设置分区。
- 在 DSH 内置「外观」里切浅色/深色会覆盖 Gruvbox，点色卡可以回来。
- 输入框/聊天框用 DSH 默认色；代码块与文件编辑卡片用当前档背景混黑，比背景深一档。
- 终端选中色保持 DSH / xterm 默认。
- light 档已移除（多处偏白）。

## 版本记录

- `v0.1.0` 初始发布：4 暗色档、语法选项、字体守卫
- `v0.1.1` 代码区/卡片加深、设置页层色加深、README 预览与徽章
- `v0.1.2` 思考中、轨迹、活动标签统一为品牌橙
- `v0.1.3` 每个主题的界面预览图
- `v0.1.4` Credits 与非官方声明
- `v0.1.5` 成本面板平价段改绿、设置开关保持主题、外观切换放行
- `v0.1.6` 粗体字重 700、字体与界面微调
- `v0.1.7` 包元数据修正，支持 npm 发布
- `v0.1.8` 测试 GitHub Actions Trusted Publishing 自动发布 npm
- `v0.1.9` 补 repository 元数据，修复 provenance 校验
- `v0.1.10` GitHub Actions 自动建 Release
- `v0.1.11` logo 与发送按钮统一 Gruvbox 亮橙
- `v0.1.12` 声明 DSH 版本要求；适配 dsh-deepseek-chat 顶部 CHAT/HARNESS 开关配色

## License

MIT，见 [LICENSE](LICENSE)。

## Credits

配色灵感来自 [morhetz/gruvbox](https://github.com/morhetz/gruvbox)（MIT）。

本项目是非官方主题，与原项目无隶属关系。

## English

Gruvbox warm retro themes for DeepSeek Harness: four dark variants, a Settings switcher, independent syntax-highlight options, and a Ctrl +/- font-resize guard. The composer keeps the DSH default surface; code blocks and file-edit cards are mixed slightly darker than the theme background. Alias-token only; static CSS; no animation or blur. See [docs/DETAIL.md](docs/DETAIL.md) for the palette and limits.
