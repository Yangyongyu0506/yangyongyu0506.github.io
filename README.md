# 杨涌玉 · 个人主页

清华大学自动化系本科生，方向为机器人操作、人形机器人强化学习与多机自主系统。

**在线访问：** [yangyongyu0506.github.io](https://yangyongyu0506.github.io/) · 中文 / English / Deutsch（页头语言按钮切换）

![桌面端首页（中文）](docs/preview-desktop.jpg)

桌面端：[中文](docs/preview-desktop.jpg) · [English](docs/preview-en.jpg) · [Deutsch](docs/preview-de.jpg) · [语言菜单](docs/preview-language.jpg) · [个人兴趣](docs/preview-interests.jpg)

项目视频：[Tinker Robot Viewer](docs/preview-tinker.jpg) · [IARC Mission 10](docs/preview-iarc.jpg) · [巴图鲁 Booster T1](docs/preview-baturu.jpg)

[完整页面](docs/preview-full.jpg) · [移动端](docs/preview-mobile.jpg) · [深色模式](docs/preview-dark.jpg)

## 页面内容

- **三语**：中文 / English / Deutsch，页头语言按钮即时切换（无刷新），默认中文，选择会记住；404 页也可切换
- **研究方向**：机器人操作与具身技能 / 人形机器人强化学习 / 多机自主系统
- **项目经历**：Tinker@FuRoC 机械臂 MCP 化、IARC Mission 10、机器人巴图鲁挑战赛（Booster T1）；OpenAMR、TankBot、芯动计划、CUADC
- **开源与协作**：`ros-perception/image_pipeline` PR #1264、IARC-THU、tinkerfuroc
- **实践经历**：北京厘清智能、天津昊晨科技
- **技术能力**：精简为 4 类核心栈；**联系方式**与一页版中文简历 PDF
- **个人兴趣**：PCB、单片机、机器人开发、无人机，每项配一段个人化文案和一段视频
- **项目视频**：Tinker Robot Viewer 位姿示教预览、IARC Mission 10 仿真录屏、机器人巴图鲁挑战赛 Booster T1 运控模型仿真验证

内容整理自个人简历与 GitHub 仓库，项目日期和数字均以简历 / 仓库为准。

## 语言

页头的语言按钮可在 **中文 / English / Deutsch** 之间即时切换（无刷新），选择保存在 `localStorage['yy-lang']`；默认中文。英文、德文文案在 `i18n/en.json` / `i18n/de.json`，中文源文在页面中，并在 `i18n/source.json` 保留一份供翻译与校对；运行 `python3 tools/build-i18n.py` 生成 `assets/js/i18n-data.js`。

切换语言时会同步更新 `<html lang>`、页面标题、description / OG / Twitter meta、导航、按钮、动态提示和 aria 标签；404 页也可切换。英文、德文版的大标题、页头品牌、404 品牌以及作者 / site name 元数据统一显示为 **Yongyu Yang**；中文版保留杨涌玉。中文版大标题下的 `YONGYU YANG` 小字只在中文版显示，英文 / 德文版隐藏。

图注、SVG 标注和 `CASE` / `FIG.` / `FILES` 等设计性英文小标签保留英文；简历 PDF 目前只有中文版，英文 / 德文按钮中会注明 (Chinese PDF) / (chinesisches PDF)。英文、德文首屏的姓名与导语字号略作调整，以容纳更长的拉丁名字和文案，并在常见桌面宽度下保持首屏完整（更窄的窗口会自然滚动）。

## 技术实现

- 纯静态 HTML / CSS / JS，无框架、无构建步骤，推送到 `main` 即由 GitHub Pages 发布
- 客户端三语切换：中文默认，英文 / 德文放在 `assets/js/i18n-data.js`；切换时同步更新 `<html lang>`、标题、meta、正文、按钮和 aria 标签，并写入 `localStorage`（`yy-lang`）
- 自托管字体子集：Noto Sans SC（400 / 700）、Noto Serif SC（700）、IBM Plex Mono（400 / 500），按页面实际用字裁剪，总计约 260 KB
- 浅色 / 深色主题：跟随系统，可手动切换并记住选择
- 响应式布局：桌面、平板、手机；移动端为全屏菜单，背景内容在菜单打开时置为 `inert`
- 无障碍：语义化标题与地标、跳转链接、键盘焦点样式、`prefers-reduced-motion`、`html[lang]` 随语言更新；axe-core 检查无违规
- 404 页同样支持三语，并有独立语言按钮；技术图注、SVG 标注和设计性英文小标签保留英文
- 三个项目配图为手写 SVG（MCP 工具矩阵、评分感知 A* 栅格、人形步态图）；三个项目页内均嵌入视频（Tinker Robot Viewer、IARC 仿真录屏、Baturu 运控仿真）
- 7 段本地 MP4 视频（3 段项目视频 + 4 段个人兴趣，均已移除音轨），原生 controls、poster 预览、无自动播放，仅预加载元数据，不依赖第三方平台
- 页面加载无第三方请求：没有字体 CDN、统计脚本或外部 JS

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 目录

```text
.
├── index.html
├── 404.html
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── i18n.js
│   │   └── i18n-data.js      # 生成的 en/de 词典
│   ├── fonts/                # 字体子集与 OFL 许可
│   ├── img/                  # favicon、分享图、纹理、视频海报
│   ├── img/video/            # 7 张视频封面
│   ├── videos/               # 7 段 MP4 视频
│   └── files/                # 简历 PDF
├── docs/                     # README 预览图
├── i18n/
│   ├── source.json           # 中文源文（供翻译）
│   ├── en.json
│   ├── de.json
│   └── STYLE.md              # 术语与风格指南
├── tools/
│   ├── og.html               # 1200×630 分享图源文件
│   ├── build-i18n.py         # 合并译文生成 i18n-data.js
│   └── subset-fonts.py       # 重新生成字体子集
├── .nojekyll
└── README.md
```

## 更新内容

- **简历**：用同名文件替换 `assets/files/yangyongyu-resume-zh.pdf`
- **文案**：直接编辑 `index.html`。新增中文后运行 `python3 tools/subset-fonts.py` 重新裁剪字体子集（需要本机有 Noto CJK 字体、`fonttools` 和 `brotli`；脚本顶部的字体路径可改）
- **分享图**：打开 `tools/og.html`，以 1200×630 截图后覆盖 `assets/img/og.png`
- **视频**：替换 `assets/videos/` 下同名 MP4；封面在 `assets/img/video/`，`index.html` 里对应的 `<video>` 标签引用它们。视频已移除音轨，默认不自动播放，仅预加载元数据，点击后播放
- **翻译**：改 `i18n/en.json` / `i18n/de.json` 后运行 `python3 tools/build-i18n.py`；若新增了字符，再运行 `python3 tools/subset-fonts.py`。中文源文在 `index.html` / `404.html` 中，同时保留一份在 `i18n/source.json` 供翻译与校对
- **项目图**：`index.html` 中三个 `.plot-svg` 为内联 SVG，改文案无需动它们

## 字体许可

- Noto Sans SC / Noto Serif SC — SIL Open Font License 1.1（子集包含德语变音字符）
- IBM Plex Mono — SIL Open Font License 1.1

仓库只分发页面实际用到的字形子集，许可文本见 `assets/fonts/OFL-*.txt`。

## 部署

仓库名为 `yangyongyu0506.github.io`，GitHub Pages 使用 `main` 分支根目录。`.nojekyll` 已加入，避免 Jekyll 处理。若 Pages 尚未开启：**Settings → Pages → Deploy from a branch → `main` / `(root)`**。

---

© 2026 杨涌玉
