# Gruvbox 主题

给 DeepSeek Harness 加一组 Gruvbox 暖色复古主题。Gruvbox 是 2012 年从 Vim 社区长出来的配色，底色偏暖，强调色是橙、黄、红、绿。

## 当前内容

暗色四档：

| 主题 id | 名称 | 背景 | 面板 | 侧栏 |
|---|---|---|---|---|
| `gruvbox-dark-hard` | Dark Hard | `#1d2021` | `#282828` | `#282828` |
| `gruvbox-dark` | Dark Medium | `#282828` | `#3c3836` | `#32302f` |
| `gruvbox-dark-soft` | Dark Soft | `#32302f` | `#3c3836` | `#3c3836` |
| `gruvbox-material-dark-soft` | Material Soft | `#32302f` | `#3c3836` | `#3c3836` |

经典三档共用：

- 主文字 `#ebdbb2`，次文字 `#a89984`
- 品牌橙 `#fe8019`
- 错误 `#fb4934`、成功 `#b8bb26`、警告 `#fabd2f`、空闲 `#928374`
- 边框 `#504945` / `#665c54`

Material Soft：

- 主文字 `#ddc7a1`，次文字 `#bdae93`
- 品牌橙 `#e78a4e`
- 错误 `#ea6962`、成功 `#a9b665`、警告 `#d8a657`、空闲 `#928374`
- 边框 `#5a524c` / `#7c6f64`
- 背景和面板与经典 Soft 相同，但取的是 base16 的 Gruvbox Material 色板

## 安装与卸载

- 安装：在 DSH 插件管理器里把本目录作为 bundle 安装（`install_bundle`），然后刷新页面。
- 卸载：`remove_bundle`。源码目录、localStorage 里的选项会保留；插件不写 DSH 安装目录。
- 本地使用不需要打包；`npm pack` 或 zip 只用于分发和备份。

## 使用

设置 → Gruvbox 主题：

- 四张色卡切换主题；
- 「语法高亮」四个选项：跟随主题 / DSH 默认 / Gruvbox 经典 / Gruvbox Material；
- 「跟随内置主题」返回 DSH 自带的浅色、深色或跟随系统；
- 选择存在 `localStorage`（`dsh-theme-gruvbox:active`、`dsh-theme-gruvbox:syntax`），刷新后恢复。

## 语法高亮

覆盖 shiki 的 `--shiki-token-*` 变量：

| token | Gruvbox 经典 | Gruvbox Material |
|---|---|---|
| keyword | `#fb4934` | `#ea6962` |
| string / string-expression | `#b8bb26` | `#a9b665` |
| constant | `#d3869b` | `#d3869b` |
| parameter | `#fe8019` | `#e78a4e` |
| function | `#fabd2f` | `#d8a657` |
| punctuation | `#ebdbb2` | `#ddc7a1` |
| comment | `#928374` | `#7c6f64` |
| link | `#83a598` | `#7daea3` |

「跟随主题」按当前色档自动选经典或 Material；「DSH 默认」移除覆盖，代码块回到内置配色。

## 字体快捷键

Ctrl/Cmd + `+`、`=`、`-`、`_` 调整字体时，DSH 会把字体写入内置设置；第三方主题 id 不进入内置设置，主题可能被读回内置值。

插件在按键后 3 秒内每 150ms 检查一次，发现主题被覆盖就恢复存储的 Gruvbox 档，同时监听 `theme/change`。主动在「外观」里切内置主题（字体没变）不会被拉回。

## 实现

- 每个档注册一个 `ThemeDefinition`（`colorScheme: 'dark'`），只覆盖 alias token。
- `html[data-dsh-gruvbox]` 标记当前激活；`data-dsh-gruvbox-variant` 记录档位；`data-dsh-gruvbox-syntax` 控制语法高亮。
- 装饰只有 `color-scheme` 和选中文字色（`rgba(189,111,62,.55)` + `#fbf1c7`），没有动画、没有 `backdrop-filter`、没有 DOM 观察器。
- 主题切换是一次 CSS 变量重算，静态样式，不持续占资源。
- 终端选中色由 xterm 自绘，CSS 覆盖无效，保持 DSH 默认。

## 限制

- 第三方主题是进程内扩展，不进入 DSH 内置设置 schema，切换入口由插件自带。
- 只覆盖 alias 层和部分组件 token；个别组件内部颜色可能仍保持内置深色。
- 终端选中色没有统一（xterm 自绘）。
- 没有 light 档。曾做过 light soft / light hard，因为多处偏白已移除。
- 不改布局、字号、字体；这些仍走 DSH 设置。

## 文件

| 文件 | 作用 |
|---|---|
| `client.js` | 主题注册、设置页、语法选项、字体恢复、CSS |
| `index.js` | Host 空壳，仅为 bundle 安装 |
| `cordis.patch.yml` | bundle patch |
| `locale/*.json` | 插件详情页中英文案 |
| `icon.svg` | 插件图标 |
| `docs/DETAIL.md` | 本文档 |
