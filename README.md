<p align="center">
  <img src="./assets/quartzflow-logo.svg" width="480" alt="QuartzFlow">
</p>

<p align="center">
  把 <a href="https://github.com/liulongbin1314/typora-theme">Typora Escook</a> 的四色标题、方格纸和三色圆点代码块带到 Obsidian。<br>
  适用于 Obsidian 1.12.0 及以上版本，基础主题无需插件。
</p>

<p align="center">
  <strong><a href="https://github.com/huangcancan-xbc/QuartzFlow/releases/latest/download/QuartzFlow.zip">下载主题 ZIP</a></strong>　·　<a href="#效果一览">效果一览</a>　·　<a href="#安装主题">安装主题</a>　·　<a href="#调整外观">调整外观</a>　·　<a href="#弹性分隔条">弹性分隔条</a>
</p>

## 效果一览

同一篇《春日摄影手记》，从明暗工作区看到笔记细节。**点击任意图片可放大查看。**

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="./assets/reading-light.webp"><img width="100%" src="./assets/reading-light.webp" alt="浅色工作区，左侧是彩色文件夹，中间是摄影手记，右侧是分级大纲"></a><br>
      <strong>浅色工作区</strong>　白底浅网格上，蓝、黄、绿、红四条色带依次标出一至四级标题。引用用金色竖线分隔。
    </td>
    <td width="50%" valign="top">
      <a href="./assets/reading-dark.webp"><img width="100%" src="./assets/reading-dark.webp" alt="同一篇摄影手记的深色工作区，展示标题底纹、金色链接和暗色代码块"></a><br>
      <strong>深色工作区</strong>　黑底搭配浅色正文，标题底纹和侧栏标记随模式变暗。两种模式的网格深浅可以分别调节。
    </td>
  </tr>
  <tr>
    <td valign="top">
      <a href="./assets/reading-details.webp"><img width="100%" src="./assets/reading-details.webp" alt="关闭网格后的选片清单，含标签、链接、高亮、隔行底色表格和勾选任务"></a><br>
      <strong>表格与清单</strong>　关掉网格后，用标签、链接和高亮标记重点。表格隔行变色，勾选后划掉已完成的任务。
    </td>
    <td valign="top">
      <a href="./assets/code.webp"><img width="100%" src="./assets/code.webp" alt="深色模式下的行内快门参数与带三色圆点的 JavaScript 代码块"></a><br>
      <strong>行内代码与代码块</strong>　橙色行内代码突出参数，成段代码保留语法高亮。三色圆点可以单独隐藏。
    </td>
  </tr>
  <tr>
    <td valign="top">
      <a href="./assets/navigation.webp"><img width="100%" src="./assets/navigation.webp" alt="左侧彩色文件夹和选中的笔记，右侧大纲按层级着色，悬停标题带下划线"></a><br>
      <strong>文件栏与大纲</strong>　文件夹按颜色分组，大纲色标呼应正文标题。鼠标悬停时，标题文字下方会出现下划线。
    </td>
    <td valign="top">
      <a href="./assets/motion.gif"><img width="100%" src="./assets/motion.gif" alt="拖动左侧栏时分隔条跟随指针弯曲，松手后回弹的动图"></a><br>
      <strong>弹性分隔条</strong>　拖动侧栏边缘时，分隔条跟随鼠标弯曲，松手后弹回。需要<a href="#弹性分隔条">另装桌面插件</a>。
    </td>
  </tr>
</table>

<sub>示例笔记使用 Obsidian 1.15.1 的基础样式与 QuartzFlow 渲染，动图模拟侧栏拖动。字体和换行会随设备而变化。</sub>

## 安装主题

1. [下载 QuartzFlow.zip](https://github.com/huangcancan-xbc/QuartzFlow/releases/latest/download/QuartzFlow.zip) 并解压，找到直接包含 `manifest.json` 和 `theme.css` 的 **QuartzFlow** 文件夹。
2. 打开你的笔记库，把这个文件夹放进 `.obsidian/themes/`。找不到 `.obsidian` 时，先在文件管理器中显示隐藏文件。没有 `themes` 就新建一个。
3. 进入 Obsidian 的 **设置 → 外观 → 主题**，选择 **QuartzFlow**。在同一页切换浅色或深色模式。

**列表里找不到主题？** 检查路径是否为 `.obsidian/themes/QuartzFlow/theme.css`，同一层应有 `manifest.json`。如果多套了一层文件夹，将内层移出来，再重启 Obsidian。

**更新时**，从 [最新版本](https://github.com/huangcancan-xbc/QuartzFlow/releases/latest) 下载同名安装包，覆盖原主题文件即可。字体已内嵌，无需另装。

## 调整外观

在 **设置 → 社区插件** 中搜索、安装并启用 **Style Settings**，再打开 **设置 → Style Settings → QuartzFlow**。展开对应分类即可调整，滑块旁的重置按钮只恢复当前一项。

| 想要的效果 | 在哪里调 |
| --- | --- |
| 字大一点，行距宽一点 | **阅读与字体** → 正文字号、行距 |
| 只在标题后显示网格，或换成纯色背景 | **背景网格** → 覆盖范围 → 仅笔记标题 / 关闭 |
| 网格更疏、更淡 | **背景网格** → 调大网格大小（8–64 像素），调低浅色或深色网格不透明度 |
| 侧栏多显示几行文件 | **界面布局** → 侧栏与标签栏间距 → 紧凑 |
| 让浅色模式的链接更醒目 | **配色与链接** → 将浅色链接颜色改为深金色 `#895C20`，或开启「加粗链接」 |
| 去掉标题色带或代码块的三色圆点 | **笔记内容** → 标题与高亮 / 代码 → 打开对应的隐藏选项 |

## 弹性分隔条

仅桌面端可选。喜欢原生拖动效果，可以跳过这一步。

1. 启用 **Style Settings**，再下载并解压 [quartzflow-elastic-dividers.zip](https://github.com/huangcancan-xbc/QuartzFlow/releases/latest/download/quartzflow-elastic-dividers.zip)。
2. 把包含 `main.js` 和插件专用 `manifest.json` 的 `quartzflow-elastic-dividers` 文件夹放进笔记库的 `.obsidian/plugins/`。
3. 重启 Obsidian，在 **设置 → 社区插件** 中启用 **QuartzFlow 弹性分隔条**。
4. 打开 **设置 → Style Settings → QuartzFlow → 弹性分隔条**，确认「开启弹性分隔条」已打开。拖动左右侧栏边缘即可试用。

| 滑块 | 默认值 | 往右调会怎样 |
| --- | --- | --- |
| 弯曲幅度 | 42 像素 | 分隔条能弯得更远 |
| 跟手程度 | 7 / 10 | 弯曲更快跟上鼠标 |
| 回弹速度 | 5 / 10 | 松手后更快回到原位 |
| 回弹阻尼 | 5 / 10 | 来回晃动更少 |

设置从下一次拖动生效。想让分隔条少晃几下，可以把「回弹阻尼」调到 8。系统开启「减少动态效果」时，保留原生拖动效果。

---

**开发**　修改 [源码](./src) 后运行 `npm run check`，即可生成主题并运行检查。

**致谢与许可**　移植自刘龙宾的 [Typora Escook](https://github.com/liulongbin1314/typora-theme)，文件图标参考 Blue Topaz。项目采用 [MIT 许可](./LICENSE)。内嵌字体为 [Source Sans Pro](./QuartzFlow/fonts/OFL-1.1.txt) 和 [Roboto Mono](./QuartzFlow/fonts/Apache-2.0.txt)。
