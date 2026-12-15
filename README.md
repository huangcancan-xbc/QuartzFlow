<p align="center">
  <img src="./assets/quartzflow-logo.svg" alt="QuartzFlow — 笔记形状的 Q 与流动的蓝色尾笔" width="100%">
</p>

<p align="center">
  <strong>清晰写作，柔和流动。</strong><br>
  将 Typora Escook 移植到 Obsidian，保留原版亮色排版，并扩展暗色模式、白板和导航体验。
</p>

<table>
  <tr>
    <th width="50%">亮色 · 清晰明快</th>
    <th width="50%">暗色 · 柔和专注</th>
  </tr>
  <tr>
    <td><a href="./assets/quartzflow-banner.png"><img src="./assets/quartzflow-banner.png" alt="QuartzFlow 亮色效果：彩虹文件夹、四色标题、mac 风格代码块与层级大纲" width="100%"></a></td>
    <td><a href="./assets/quartzflow-banner-dark.png"><img src="./assets/quartzflow-banner-dark.png" alt="QuartzFlow 暗色效果：柔和正文、彩色标题底纹与清晰的大纲标记" width="100%"></a></td>
  </tr>
</table>

<p align="center"><sub>使用本主题 CSS 渲染的示例布局 · 点击任一图片查看完整大图</sub></p>

<details>
<summary>对照 Typora Escook 原版与 QuartzFlow 的亮色排版</summary>

![同一篇示例的原版和移植版效果](./assets/escook-comparison.png)

左栏加载 [Escook 原版 CSS](https://github.com/liulongbin1314/typora-theme/blob/f6fa770fc642d02a54fb34cc8ae81c3dc8c82919/escook-light.css)，右栏加载 Obsidian 1.15.1 的基础样式与 QuartzFlow。两栏均由浏览器以 16 像素字号和本地 Gilroy 字体渲染，使用模拟的文档结构。实际笔记跟随 Obsidian 字号。

</details>

## 特性

- **Escook 排版**：白底黑字、四色粗底纹标题、金色链接、灰底引用和方格纸背景。阅读视图、Live Preview 与源码模式共用行宽设置。
- **白板卡片**　代码块使用紧凑留白和正文色，长标识符可换行。普通笔记的阅读视图和实时预览保留三色圆点。
- **完整界面**：统一文件栏、标签页、菜单、弹窗、Hover Preview 和设置页。
- **彩虹导航**：文件夹分组、文件图标与拖放目标提供清晰的层级反馈。
- **精修正文**：彩色标题、macOS 风格代码块、表格、引用和紧凑列表。
- **本地且自包含**：字体构建后内嵌到 `theme.css`，无远程请求或安装路径依赖。
- **可配置**：支持 Style Settings 调整颜色、字体、字号、宽度、圆角和密度。
- **弹性分隔条（可选）**：配套插件让左右侧栏分隔线随拖动方向柔和弯曲、松手弹性回位，并缓和端点附近的弯折。

![QuartzFlow 白板卡片示例，四张单行卡片和六张多行卡片](./assets/quartzflow-canvas.png)

<p align="center"><sub>白板排版示例 · 使用构建后的主题样式及模拟卡片渲染</sub></p>

## 安装

### 手动安装

1. 下载仓库中的 [`QuartzFlow`](./QuartzFlow) 文件夹。
2. 将它复制到 `<你的仓库>/.obsidian/themes/QuartzFlow/`。
3. 在 Obsidian 的 **设置 → 外观 → 主题** 中选择 **QuartzFlow**。

更新时覆盖该文件夹，然后重新加载 Obsidian。主题最低支持版本为 **Obsidian 1.12.0**。

> QuartzFlow 尚未声明已上架 Obsidian 社区主题目录；在正式通过审核前，请使用手动安装。

## 自定义

主题无需插件即可使用。安装社区插件 **Style Settings** 后，打开 **设置 → Style Settings → QuartzFlow**。点击「阅读与字体」「背景网格」「弹性分隔条」「界面布局」「配色与链接」或「笔记内容」展开对应设置。每个滑块右侧的重置按钮可单独恢复该项默认值。

- **行宽与行距**　开启「限制行宽」后，桌面页面默认最大宽度为 1100 像素，扣除左右各 30 像素留白，文字区最大宽度为 1040 像素。关闭后可以用满窗格。默认行高为字号的 1.6 倍。
- **字体**　默认优先使用主题字体，可在「阅读与字体 → 字体选择」中开启「优先使用 Obsidian 的字体」。源码模式使用等宽字体。主题不会改写笔记库里的字体设置。
- **大纲与链接**　悬停或用键盘聚焦内置大纲和 Quiet Outline 的标题时，标题文字会显示细下划线。普通链接沿用正文的字重，可在「配色与链接」开启「加粗链接」。
- **明暗配色**　强调色、链接、默认高亮和行内代码支持分别设置亮色与暗色。围栏代码使用正文色和语法高亮。

亮色模式以 [Escook 原版样式](https://github.com/liulongbin1314/typora-theme/blob/master/escook-light.css) 和[两张上游预览图](https://github.com/liulongbin1314/typora-theme#预览效果)为参照。正文和行内代码优先使用本机的 Gilroy、阿里巴巴普惠体。发布包内嵌 Source Sans Pro 和 Roboto Mono，未安装原版字体时使用后备字体。代码字符串和网址使用原版颜色，其余语法配色参考上游预览图。语法分词、编辑器行号和折叠交给 Obsidian。白板、悬浮预览和嵌入笔记保留宿主的内容边距。

### 背景网格

在 **设置 → Style Settings → QuartzFlow → 背景网格** 中单独调整方格纸。默认沿用 Escook 的正文网格，侧栏为纯色。

| 选项 | 调节方式 |
| --- | --- |
| 覆盖范围 | 仅正文、仅笔记标题、仅顶部栏、仅侧栏、正文与侧栏、正文与顶部栏、全覆盖、关闭 |
| 浅色 / 深色网格不透明度 | 两个独立滑块，可调 0–100%，默认分别为 4% 和 5.5%。只影响网格线 |
| 网格大小 | 8–64 像素，默认 20 像素，每次调整 1 像素 |

「仅正文」覆盖阅读视图和编辑区。「仅笔记标题」只在篇名和一至六级标题所在的行铺网格。「仅顶部栏」覆盖标签栏和文件导航栏。「全覆盖」包括上述工作区、侧栏、功能区和状态栏。白板保留原生点阵，打印不带网格。旧版的两个网格开关已合并至「覆盖范围」。

可对照[浅色正文网格](./assets/quartzflow-workspace.png)和[深色全覆盖网格](./assets/quartzflow-workspace-dark.png)。两张示例在浏览器中加载 Obsidian 基础样式和主题，展示顶部按钮分区与右侧大纲的悬停效果。

### 弹性分隔条（可选）

此效果需要启用 **QuartzFlow 主题**、**Style Settings** 和配套插件，仅用于桌面端：

1. 在 Obsidian 仓库中创建 `.obsidian/plugins/quartzflow-elastic-dividers/`。
2. 将 [`src/plugins/elastic-dividers`](./src/plugins/elastic-dividers) 中的 `main.js` 和 `manifest.json` 直接复制进去，使用该目录中的插件清单。
3. 重新加载 Obsidian，在 **设置 → 社区插件** 中启用 **QuartzFlow 弹性分隔条**。

插件只观察左右侧栏的原生拖动，保持分隔线原有粗细。轻微回拖 2 像素以内不会立刻反向，短拖松手时快速收回，长拖保留更明显的回弹。窗口失焦或中断拖动时立即清理动画。插件不读写笔记，也不联网。

打开 **设置 → Style Settings → QuartzFlow → 弹性分隔条**。开关默认开启。使用 1.0.4 或更新版本的配套插件，可以分别调整下面四项，下次拖动侧栏时生效。

| 设置 | 默认值 | 范围 | 往右调的效果 |
| --- | --- | --- | --- |
| 弯曲幅度 | 42 像素 | 8–64 像素 | 分隔条可以弯得更远 |
| 跟手程度 | 7 | 1–10 | 拖动时弯曲更快跟上鼠标 |
| 回弹速度 | 5 | 1–10 | 松手后更快回到原位 |
| 回弹阻尼 | 5 | 1–10 | 松手后来回晃动更少 |

想保留弧度又减少晃动，可以先把回弹阻尼调到 8。系统开启「减少动态效果」、未安装插件或关闭开关时，侧栏使用原生分隔条。

主题和配套插件分别安装，源码统一放在本项目中：

| 内容 | 项目中的位置 | Obsidian 中的安装位置 |
| --- | --- | --- |
| 主题 | `QuartzFlow/` | `.obsidian/themes/QuartzFlow/` |
| 弹性分隔条插件 | `src/plugins/elastic-dividers/` | `.obsidian/plugins/quartzflow-elastic-dividers/` |
| 开发检查脚本 | `scripts/` | 无需安装 |

更新插件时，覆盖插件目录中的这两个文件，再停用并重新启用该插件。若开关已开启但没有效果，先确认社区插件已启用、文件没有多套一层目录，以及系统是否开启了“减少动态效果”。

## 开发

`src/` 统一存放主题与配套插件源码。主题 CSS 按数字前缀排序构建，插件 JavaScript 不会合并进 `theme.css`：

```text
src/
  00-settings.css     Style Settings 元数据
  01-fonts.css        本地字体声明
  02-tokens/          明暗模式与设计变量
  03-core/            Obsidian 官方变量映射
  04-editor/          正文、标题、代码、表格等
  05-app/             应用外壳与侧边栏
  06-components/      菜单、弹窗、表单和提示窗
  08-features/        彩虹文件夹、文件图标与特色交互
  99-safeguards.css   最后加载的兼容规则
  plugins/
    elastic-dividers/
      main.js        弹性分隔条逻辑
      manifest.json  配套插件元数据
QuartzFlow/
  manifest.json       主题元数据
  theme.css           生成的发布产物
  fonts/              构建时内嵌的字体源
scripts/
  audit.mjs           主题静态检查报告
  check-canvas.html   白板卡片与正文的浏览器排版检查
  check-escook.html   上游 Escook 与移植版的浏览器排版对照
  check-elastic-dividers.cjs  配套插件回归检查
build.mjs             主题构建、监听与部署
```

开发检查需要 Node.js，无需安装 npm 依赖。主题可独立使用；可选插件依赖 Obsidian 提供的插件 API。

README 宣传图的源文件为 [`assets/quartzflow-preview.html`](./assets/quartzflow-preview.html)，直接引用构建后的主题 CSS。打开后可使用 `?mode=dark` 查看暗色版；页面自带 `checkPreview()`，检查大纲对应关系与文字裁切。导出图使用微软雅黑，未分发系统字体文件。

修改正文时可用 [`scripts/check-escook.html`](./scripts/check-escook.html) 直接对照上游。将原版 `escook-light.css`、同级的 `escook/` 字体目录及 Obsidian 的 `app.css` 放入本机项目的 `.tmp/`，构建后在浏览器打开页面。也可用查询参数 `escook`、`app`、`theme` 指向已有的本地 CSS 文件。页面按两种宿主结构排版同一段内容，自动对照标题、列表、引用、表格、脚注、代码等计算样式。控制台运行 `await checkEscook()` 可查看差异。加上 `preview` 参数可在通过时隐藏报告。无需提交这些本地参考文件。

构建后，在浏览器打开 [`scripts/check-canvas.html`](./scripts/check-canvas.html)，切换明暗模式即可检查 10 张固定尺寸卡片、长标识符换行、代码装饰开关和语法标签间距。页面会显示结果，控制台运行 `await checkCanvas()` 可获取失败项。此项独立于 `npm run check`，使用简化的宿主布局。实际发布前还需在 Obsidian 中检查缩放、进入编辑、聚焦滚动和嵌入笔记。白板示例图取自该页面的 `#canvas` 视图，窗口为 1600 × 488 像素。

```bash
npm run build         # 生成 QuartzFlow/theme.css
npm run dev           # 监听 src/ 并持续构建
npm run audit         # 检查路径、字体和 CSS 风险
npm run check         # 构建、主题静态审计和插件回归检查
node scripts/check-elastic-dividers.cjs # 验证可选分隔条插件的拖动与回弹
```

`audit.mjs` 扫描 CSS 结构、重复声明、字体与资源引用和 Style Settings 元数据。`check-elastic-dividers.cjs` 在模拟环境中验证四项参数的作用、上下限组合、不同刷新率、换向、回弹、端点曲率、开关和状态清理，失败时以非零状态退出。两者都应随源码提交，日常使用主题或插件时不会运行。外观与拖动手感还需在 Obsidian 中检查。

本地部署主题可运行 `npm run deploy -- --vault="<vault-path>"`，或将测试仓库路径写入被忽略的 `.vault` 文件。此命令只复制 `theme.css`；配套插件按上面的步骤单独更新。`npm run dev` 监听 `src/` 并重建主题，不会热重载 Obsidian 中的插件。不要直接编辑生成的 `QuartzFlow/theme.css`。

若旧版主题目录中已有可供个人使用的 `fonts/gilroy-400-full.woff2`，可在部署时加上 `--use-vault-gilroy`。该选项只将目标库已有的字体嵌入该库的样式，不改变仓库发布包。常规部署会恢复标准字体配置。

## 发布

本次版本说明见 [1.2.0 更新说明](./docs/releases/1.2.0.md)。

创建 GitHub Release 前：

1. 更新 `QuartzFlow/manifest.json` 的语义化版本。
2. 运行 `npm run check` 并在明暗模式下手动验证主要界面。
3. 创建与 manifest 版本一致的标签，例如 `1.2.0`，不额外添加 `v` 前缀。
4. 将 `QuartzFlow/manifest.json` 和 `QuartzFlow/theme.css` 作为 Release 附件上传。

这是 [Obsidian 官方主题发布流程](https://docs.obsidian.md/themes/app-themes/submit-theme) 要求的核心发布资产。

GitHub 源码仓库保留 `src/`、`scripts/`、`build.mjs` 和同步生成的 `QuartzFlow/theme.css`。主题发布附件与开发工具分开；若同时分发可选插件，应将其 `main.js` 和插件 `manifest.json` 单独打包，勿与主题清单混用。主题和插件各自维护版本号。

## 贡献

提交问题时请附上 Obsidian/操作系统版本、明暗模式、复现步骤和截图。代码贡献请阅读 [`AGENTS.md`](./AGENTS.md)，并提交同步重建后的 `QuartzFlow/theme.css`。

## 致谢与许可

QuartzFlow 基于 [liulongbin1314](https://github.com/liulongbin1314) 的 [Typora Escook Theme](https://github.com/liulongbin1314/typora-theme) 继续设计与移植，感谢原作者提供的视觉基础。
