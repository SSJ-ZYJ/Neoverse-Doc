<div align="center">

# Neoverse-Docs

**一份面向计算机相关专业学生的文档**

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Bun](https://img.shields.io/badge/Bun-1.0-F9F1E0?logo=bun&logoColor=black)](https://bun.sh)

</div>

## 目录

- [项目简介](#项目简介)
- [技术栈](#技术栈)
- [读者功能](#读者功能)
- [快速开始](#快速开始)
- [可用命令](#可用命令)
- [贡献与反馈](#贡献与反馈)
- [License](#license)

## 项目简介

Neoverse-Docs 是一份持续更新的开源在线学习文档，面向计算机科班学生与开发者。

网站支持中文 / English 双语阅读，英文内容仍在建设中。具体章节与内容状态以站点实际内容为准。

## 技术栈

本项目是一套基于现代 Web 技术构建的静态文档站：

| 技术 | 用途 |
| :--- | :--- |
| Next.js 16 + React 19 | 应用框架与运行时，生产环境静态导出 |
| fumadocs | 文档引擎：页面树、MDX 编译、静态搜索与文档布局 |
| MDX（Markdown + JSX） | 文档内容格式，支持组件嵌入与交互语法 |
| Tailwind CSS v4 | 样式体系（组件 Token + 工具类） |
| Mermaid + KaTeX | 图表与数学公式渲染 |
| Giscus | 基于 GitHub Discussions 的文档评论区 |
| TypeScript + Biome | 类型安全与代码质量检查 |
| Bun | 包管理与开发 / 构建脚本 |

更多技术细节见站点「关于与共建」章节。

## 读者功能

- **全文搜索**：支持中文与英文关键词搜索，中文页面标题支持无声调全拼与拼音首字母；可将搜索范围限定到单个章节
- **阅读偏好与语言**：切换浅色 / 深色主题，按高 / 中 / 低三档调整动效，并独立控制实验性动效与中英文界面
- **代码块与图文**：代码块一键复制、多语言示例切换；提示块、折叠内容、Mermaid 交互图表与 LaTeX 公式
- **任务进度**：文档中的任务项可直接勾选，并在当前浏览器按页面保存进度；开启 `todoProgress` 的页面会展示进度概览
- **社区互动**：每页底部提供基于 GitHub Discussions 的评论区，也可通过 GitHub Issues 反馈问题

## 快速开始

### 前置要求

- **Node.js** >= 20
- **Bun** >= 1.0
- **UI 依赖**：使用官方 npm 精确版本，不再需要兄弟 UI 仓库或被忽略的历史 tarball；`bun install --frozen-lockfile` 按锁文件安装。

### Neoverse UI 依赖边界

当前发布基线为 `tokens` / `tailwind` / `react` 0.3.0、`motion` / `glass-runtime` 0.2.1、`giscus-theme` 0.2.0；三个 overrides 与对应直接依赖保持一致。版本按各包实际发布线锁定，不统一写成同一个版本号。

交互组件 `UiAction`、`UiButton`、`UiIconButton` 经 `src/runtime/neoverse-ui.ts` 的窄客户端入口接入，避免共享组件生成的事件处理器穿过 RSC 边界。页面及展示用 `UiNotice` 保持服务端渲染；路由、文案、业务布局与事件仍由 Docs 管理。

`bun run sync:ui-assets` 会复制已安装的 Giscus 主题。只有在隔离验收中显式切为兄弟仓库 `file:` 依赖时，才先委托 UI 的 `scripts/sync-consumer.ts` 构建并核验全部嵌套 dist；它不自动升级依赖，也不改变正式 npm 来源。本地候选验证不能代替正式包安装结果。跨版本契约见 [0.1 → 0.2](https://github.com/SSJ-ZYJ/Neoverse-UI/blob/dev/docs/migration-0.2.0.md) 与 [0.2 → 0.3](https://github.com/SSJ-ZYJ/Neoverse-UI/blob/dev/docs/migration-0.3.0.md)。

### 安装与运行

```bash
git clone https://github.com/SSJ-ZYJ/Neoverse-Doc.git
cd Neoverse-Doc
bun install --frozen-lockfile
bun dev         # 启动开发服务器，浏览器打开 http://localhost:3001
```

### 构建部署

```bash
bun run generate:content # 内容准备：校验内容并在本机增量生成 Mermaid 静态 SVG
bun run report:content    # 输出 Content IR Metadata Coverage、健康摘要与可选 Taxonomy
bun run build   # 生产构建，产物位于 out/ 目录
bun run start   # 本地预览静态产物
```

内容准备会优先复用已生成的 Mermaid 静态 SVG，仅渲染变化部分；生产构建不渲染图表，只按 Content IR 对资产做哈希与完整性校验，缺失或过期会直接失败——提交文档前应在本机运行 `bun run generate:content` 并提交生成产物，保持正常页面无需加载 Mermaid 布局引擎。生产构建还会生成 `robots.txt`、`sitemap.xml` 与社交分享图；构建结束后会自动校验产物完整性（页面数量、搜索索引与 Mermaid 资产清单）。构建产物均为纯静态文件，可部署到任意静态托管平台。

## 可用命令

| 命令 | 说明 |
| :--- | :--- |
| `bun dev` | 启动开发服务器（`predev` 自动执行内容准备管线） |
| `bun run generate:content` | 内容准备管线：Content IR 派生、内容校验与 Mermaid 静态 SVG 增量生成 |
| `bun run report:content` | 输出 Metadata Coverage 与 Content Health；追加 `-- --verbose` 查看详细诊断，追加 `-- --taxonomy` 查看 Registry |
| `bun run check:content` | 内容校验 + Mermaid 资产哈希对账（`prebuild` 自动执行，零 Puppeteer） |
| `bun run check:architecture` | 架构层依赖边界检查（`prebuild` 自动执行） |
| `bun run build` | 生产构建（输出至 `out/`） |
| `bun run typecheck` | 类型检查（含 MDX 内容校验） |
| `bun run check:callouts` | 共享 Callout 的服务端兼容性检查，无浏览器 |
| `bun run check:reading` | 使用现有 `out/` 运行阅读组件与真实页面浏览器回归 |
| `bun run lint` | Biome Lint |
| `bun run format` | Biome 格式化 |
| `bun run check` | Biome 检查并自动修复 |

PR 的 Quality 流程在单测后执行 `check:callouts`。Build 流程只构建一次，随后安装当前 Puppeteer 所需的 Chrome，并用同一份静态产物执行 `check:reading`；不重新构建站点或生成 Mermaid。浏览器回归在远端运行，工作流配置通过检查不代表页面回归已经通过。

## 贡献与反馈

欢迎参与内容写作、翻译与改进：

- 写作规范、内容语法与提交流程见 [CONTRIBUTING.MD](CONTRIBUTING.MD)，或直接阅读站点「关于与共建」中的[贡献指南](https://docs.shenshijun.space/zh/docs/about/contributing)
- 问题与建议：请在仓库提交 [GitHub Issues](https://github.com/SSJ-ZYJ/Neoverse-Doc/issues)

## License

- **代码**：[MIT](LICENSE) © 2026 [Shenshijun](https://github.com/SSJ-ZYJ)
- **文档内容**：[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
