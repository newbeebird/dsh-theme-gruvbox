# dsh-theme-gruvbox

[![CI](https://github.com/newbeebird/dsh-theme-gruvbox/actions/workflows/ci.yml/badge.svg)](https://github.com/newbeebird/dsh-theme-gruvbox/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/dsh-theme-gruvbox)](https://www.npmjs.com/package/dsh-theme-gruvbox)
[![Release](https://img.shields.io/github/v/release/newbeebird/dsh-theme-gruvbox)](https://github.com/newbeebird/dsh-theme-gruvbox/releases)
[![License](https://img.shields.io/github/license/newbeebird/dsh-theme-gruvbox)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%E2%89%A50.2.1-green)](https://github.com/newbeebird/dsh-theme-gruvbox)
[![GitHub stars](https://img.shields.io/github/stars/newbeebird/dsh-theme-gruvbox)](https://github.com/newbeebird/dsh-theme-gruvbox/stargazers)
[![awesome · DSH plugin](https://awesome-dsh-plugin.com/badge.svg)](https://awesome-dsh-plugin.com/p/newbeebird/dsh-theme-gruvbox/)

给 DeepSeek Harness 的 Gruvbox 暖色复古主题。Gruvbox 是 2012 年 Vim 社区的配色，底色偏暖，强调色是橙、黄、红、绿。

This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display its plugin information.

![Gruvbox 主题介绍](docs/theme-banner.png)

## 界面预览

真实界面截图（左侧工作区、会话列表与费用信息已打码）：

| 对话界面（Dark） | 三栏布局（Medium） |
|---|---|
| ![对话界面](docs/screenshots/dark.png) | ![三栏布局](docs/screenshots/dark-medium.png) |

| 设置页（Material Soft） |
|---|
| ![设置页](docs/screenshots/material-soft.png) |

## 特性

- 4 个暗色档：Dark Hard / Dark Medium / Dark Soft / Material Soft
- 设置页切换，选择存本地
- 语法高亮独立选项：跟随主题 / DSH 默认 / Gruvbox 经典 / Gruvbox Material
- Ctrl + / Ctrl − 调字体不会回退
- 输入框和聊天框保持 DSH 默认；代码块、文件编辑卡片按主题背景加深一档
- 成本面板平价段绿色，峰时段保持原生橙
- 纯 CSS 变量 + 静态样式，无动画、无模糊

## 安装

### 从 npm（推荐）

```sh
dsh plugin --profile web add dsh-theme-gruvbox
```

桌面版把 `--profile web` 换成 `--profile desktop`。

### 从 Release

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

## 第三方插件适配

主题会主动适配以下第三方插件。规则依赖插件自己的类名，插件改版后可能静默失效（那一块回到插件默认配色）：

| 插件 | 适配内容 |
|---|---|
| `dsh-cost-meter` | 平价时段改 Gruvbox 绿（Material 档 `#9fc98f`）；峰时段保持插件原生橙。依赖 `.cm-peak-progress`、`.cm-peak-strip`、`.cm-peak-classic` 等类名。 |
| `dsh-deepseek-chat` | CHAT / HARNESS 开关的选中态从插件写死的白底改成内嵌橙色凹槽。依赖 `.dsh-chat-modes button[aria-pressed]`。 |

通用品牌选择器（`logo` / `wordmark` / `brand`）只作用于 DSH 自身，已用 `:not([class*="dsh-" i])` 排除以 `dsh-` 开头的第三方插件元素，避免把插件的品牌字也染成橙色。

适配验证版本：`dsh-cost-meter 1.9.x`、`dsh-deepseek-chat 0.2.x / 0.3.x`。

## 版本记录

| 版本 | 更新内容 |
|---|---|
| `v0.2.0` | 主题介绍画；修复切换 Agent 预设后主题变白；补充 npm 安装命令、dsh-plugin.org 授权声明与徽章 |
| `v0.1.14` | 主按钮统一 Gruvbox 橙；品牌选择器收窄到 DSH 自身；文档补充第三方插件适配清单 |
| `v0.1.13` | README 换成三张真实界面截图 |
| `v0.1.12` | 声明 DSH 版本要求；适配 dsh-deepseek-chat 顶部 CHAT/HARNESS 开关配色 |
| `v0.1.11` | logo 与发送按钮统一 Gruvbox 亮橙 |
| `v0.1.10` | GitHub Actions 自动建 Release |
| `v0.1.9` | 补 repository 元数据，修复 provenance 校验 |
| `v0.1.8` | 测试 GitHub Actions Trusted Publishing 自动发布 npm |
| `v0.1.7` | 包元数据修正，支持 npm 发布 |
| `v0.1.6` | 粗体字重 700、字体与界面微调 |
| `v0.1.5` | 成本面板平价段改绿、设置开关保持主题、外观切换放行 |
| `v0.1.4` | Credits 与非官方声明 |
| `v0.1.3` | 每个主题的界面预览图 |
| `v0.1.2` | 思考中、轨迹、活动标签统一为品牌橙 |
| `v0.1.1` | 代码区/卡片加深、设置页层色加深、README 预览与徽章 |
| `v0.1.0` | 初始发布：4 暗色档、语法选项、字体守卫 |

## License

MIT，见 [LICENSE](LICENSE)。

## Credits

配色灵感来自 [morhetz/gruvbox](https://github.com/morhetz/gruvbox)（MIT）。

本项目是非官方主题，与原项目无隶属关系。

## English

Gruvbox warm retro themes for DeepSeek Harness: four dark variants, a Settings switcher, independent syntax-highlight options, and a Ctrl +/- font-resize guard. The composer keeps the DSH default surface; code blocks and file-edit cards are mixed slightly darker than the theme background. Alias-token only; static CSS; no animation or blur. See [docs/DETAIL.md](docs/DETAIL.md) for the palette and limits.
