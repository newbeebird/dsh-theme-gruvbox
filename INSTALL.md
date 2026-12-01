# 安装与分发

仓库：https://github.com/newbeebird/dsh-theme-gruvbox  
Releases：https://github.com/newbeebird/dsh-theme-gruvbox/releases

## 从 Release 安装（推荐）

1. 打开 Releases，下载最新的 `dsh-theme-gruvbox-*.zip`。
2. 解压。
3. 在 DSH 插件管理器里把解压后的 `dsh-theme-gruvbox` 目录作为 bundle 安装（`install_bundle`）。
4. 刷新页面。

## 从源码目录安装

1. 克隆或下载本仓库。
2. 在 DSH 插件管理器里把本目录作为 bundle 安装，刷新页面。
3. 打开 设置 → Gruvbox 主题，选择色卡。

## 分发给别人

- **GitHub Release（推荐）**：上传 zip，别人下载解压后安装目录。
- **Git 克隆**：别人 `git clone` 本仓库后，把仓库目录作为 bundle 安装。
- **npm**：需要 npm 账号且包名可用，`npm publish` 后按包名安装。

## 说明

- 本地使用不需要打包；zip 只用于分发和备份。
- 插件不写 DSH 安装目录；卸载用 `remove_bundle`。
- 主题选择存在浏览器 localStorage；卸载后源码目录和选项保留。
