# 初中各科学习实验室（sh-junior-school-lab）

上海初中各科目学习页面集合，基于 **Astro** 框架构建，输出纯静态站点（`dist/`），零运行时依赖。

## 技术栈

- **Astro 7**：静态站点生成，`npm run build` 产出 `dist/`，可直接部署到任意静态托管（Cloudflare Pages / GitHub Pages）
- 门户与科目首页为 `.astro` 组件，统一布局 `src/layouts/BaseLayout.astro`（含亮/暗主题脚本）
- 复杂交互专题页作为静态资源放 `public/`，由 Astro 原样输出

## 目录结构

```
├── astro.config.mjs        Astro 配置（静态输出）
├── package.json            依赖与构建脚本
├── src/
│   ├── layouts/BaseLayout.astro   全站统一布局（hero + slot + footer + 主题脚本）
│   ├── pages/
│   │   ├── index.astro             门户首页（科目列表）
│   │   ├── math/index.astro        数学科首页（全部数学题目列表）
│   │   └── history/index.astro    历史科首页
│   └── styles/global.css    门户与科首页样式（构建时复制到 dist/styles/）
├── public/                 静态资源（原样输出到 dist/）
│   ├── assets/
│   │   ├── images/history/   历史科 149 张题目图（按科目分目录）
│   │   └── ts/              TypeScript 资源
│   ├── math/                9 个数学专题页（自包含 HTML）
│   ├── history/              历史练习册页
│   └── theme.js             专题页共享主题脚本
└── dist/                   构建产物（npm run build 生成，不入库）
```

## 科目导航

| 科目 | 首页 | 内容 |
|---|---|---|
| 数学 | /math/ | 函数图像演示、压轴题图解、期中真题详解、立体/平面几何专题（9 页） |
| 历史 | /history/ | 《中国历史第一册（五四学制·人教版）》2026 配套《练习部分》全 59 页 |

## 开发命令

```bash
npm install        # 安装依赖
npm run dev        # 本地开发服务器（http://localhost:4321）
npm run build      # 构建静态站点到 dist/
npm run preview    # 本地预览构建产物
```

## 主题切换

- 每个页面右上角有 ☾/☀ 圆形按钮，点击在亮色与暗黑主题间切换，选择会被记住（localStorage 键 `jml-theme`）
- 未手动选择时自动跟随系统深浅色偏好
- 支持分享链接强制指定主题：`?theme=dark` 或 `?theme=light`
- A4 打印页在暗黑模式下只暗化背景衬底，打印输出恒为白纸黑字

## 部署

`npm run build` 产出 `dist/` 后，用 Cloudflare 官方 CLI 部署：`npx cf pages deploy dist --project-name sh-junior-school-lab`（cf 为 Cloudflare 统一命令行，替代旧版 wrangler；DNS 受限网络下需设 HTTPS_PROXY 与 NODE_USE_ENV_PROXY=1）。

> AI生成