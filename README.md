# 杨涌玉 · 个人主页

清华大学自动化系本科生，方向为机器人操作、人形机器人强化学习与多机自主系统。

**在线访问：** [yangyongyu0506.github.io](https://yangyongyu0506.github.io/)

![桌面端首页](docs/preview-desktop.jpg)

[完整页面](docs/preview-full.jpg) · [移动端](docs/preview-mobile.jpg) · [深色模式](docs/preview-dark.jpg)

## 页面内容

- **研究方向**：机器人操作与具身技能 / 人形机器人强化学习 / 多机自主系统
- **项目经历**：Tinker@FuRoC 机械臂 MCP 化、IARC Mission 10、机器人巴图鲁挑战赛（Booster T1）；OpenAMR、TankBot、芯动计划、CUADC
- **开源与协作**：`ros-perception/image_pipeline` PR #1264、IARC-THU、tinkerfuroc
- **实践经历**：北京厘清智能、天津昊晨科技
- **技术能力**与**联系方式**
- 一页版中文简历 PDF 下载

内容整理自个人简历与 GitHub 仓库，项目日期和数字均以简历 / 仓库为准。

## 技术实现

- 纯静态 HTML / CSS / JS，无框架、无构建步骤，推送到 `main` 即由 GitHub Pages 发布
- 自托管字体子集：Noto Sans SC（400 / 700）、Noto Serif SC（700）、IBM Plex Mono（400 / 500），按页面实际用字裁剪，总计约 240 KB
- 浅色 / 深色主题：跟随系统，可手动切换并记住选择
- 响应式布局：桌面、平板、手机；移动端为全屏菜单，背景内容在菜单打开时置为 `inert`
- 无障碍：语义化标题与地标、跳转链接、键盘焦点样式、`prefers-reduced-motion`；axe-core 检查无违规
- 三个项目配图为手写 SVG（MCP 工具矩阵、评分感知 A* 栅格、人形步态图），不依赖图片素材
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
│   ├── js/main.js
│   ├── fonts/                # 字体子集与 OFL 许可
│   ├── img/                  # favicon、分享图、纹理
│   └── files/                # 简历 PDF
├── docs/                     # README 预览图
├── tools/
│   ├── og.html               # 1200×630 分享图源文件
│   └── subset-fonts.py       # 重新生成中文字体子集
├── .nojekyll
└── README.md
```

## 更新内容

- **简历**：用同名文件替换 `assets/files/yangyongyu-resume-zh.pdf`
- **文案**：直接编辑 `index.html`。新增中文后运行 `python3 tools/subset-fonts.py` 重新裁剪字体子集（需要本机有 Noto CJK 字体、`fonttools` 和 `brotli`；脚本顶部的字体路径可改）
- **分享图**：打开 `tools/og.html`，以 1200×630 截图后覆盖 `assets/img/og.png`
- **项目图**：`index.html` 中三个 `.plot-svg` 为内联 SVG，改文案无需动它们

## 字体许可

- Noto Sans SC / Noto Serif SC — SIL Open Font License 1.1
- IBM Plex Mono — SIL Open Font License 1.1

仓库只分发页面实际用到的字形子集，许可文本见 `assets/fonts/OFL-*.txt`。

## 部署

仓库名为 `yangyongyu0506.github.io`，GitHub Pages 使用 `main` 分支根目录。`.nojekyll` 已加入，避免 Jekyll 处理。若 Pages 尚未开启：**Settings → Pages → Deploy from a branch → `main` / `(root)`**。

---

© 2026 杨涌玉
