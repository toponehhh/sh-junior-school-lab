# 初中各科学习实验室（sh-junior-school-lab）

上海初中各科目学习页面集合。全部为纯原生 HTML/CSS/JS，零外部依赖，离线可用。

## 目录结构

```
├── index.html            站点门户（科目列表）
├── framework.css         门户与各科首页的统一框架样式
├── theme.js              全站共享主题脚本（亮/暗切换、返回主页）
├── assets/               全站统一资源文件夹
│   ├── images/           图片资源
│   └── ts/               TypeScript 资源
├── math/                 数学科
│   ├── index.html        数学科首页（全部数学题目列表）
│   └── …                 9 个专题页
└── history/              历史科
    ├── index.html        历史科首页
    ├── chinese-history-book1-practice-2026.html
    └── 练习册图片/        149 张题目图
```

## 科目导航

| 科目 | 首页 | 内容 |
|---|---|---|
| 数学 | [math/](math/) | 函数图像演示、压轴题图解、期中真题详解、立体/平面几何专题（9 页） |
| 历史 | [history/](history/) | 《中国历史第一册（五四学制·人教版）》2026 配套《练习部分》全 59 页 |

## 数学页面导航

| 页面 | 说明 |
|---|---|
| [math/index.html](math/index.html) | 数学科首页 |
| [math/parabola-translation.html](math/parabola-translation.html) | 抛物线平移演示器：a/h/k 滑块、顶点/对称轴/公式实时联动、6 个示例、平移动画 |
| [math/inverse-function.html](math/inverse-function.html) | 反比例函数与图像：积不变定义、描点法、k 正负两族双曲线、k 滑块与拖点交互、易错点 |
| [math/problem-26-3.html](math/problem-26-3.html) | 二次函数压轴题（第 26 题(3)）图解：等腰直角三角形 MNO 的 4 种情况 |
| [math/absolute-value-a4.html](math/absolute-value-a4.html) | 绝对值练习（第 3、4 题）A4 打印版，附参考答案与逐步解析（含数轴示意图、选项陷阱拆解） |
| [math/midterm-yangpu-2025.html](math/midterm-yangpu-2025.html) | 25学年七上期中卷（杨浦新教材）全卷 28 题逐题详解：答案速查＋四模块解析＋SVG 图解，已与老师参考答案核对 |
| [math/midterm-yangpu-2024.html](math/midterm-yangpu-2024.html) | 期中综合卷3（2024 杨浦）全卷 30 题逐题详解：答案速查＋四模块解析；第 27 题排印瑕疵侦探专题、第 7 题立方差反例陷阱、压轴答案 2024 彩蛋、拼图/几何双 SVG |
| [math/midterm-2026.html](math/midterm-2026.html) | 2026学年七上期中质量调研卷 26 题逐题详解：手写参考答案逐题核对；幂=1三分支、双正方形面积规律、阴影分解、类比探究压轴（3636）；第25(2)题印误 b→c 专题；四幅 SVG 图解 |
| [math/dodecahedron.html](math/dodecahedron.html) | 正十二面体顶点/棱/面速算与欧拉公式：先乘后除计数、可拖拽立体图、五种正多面体对照、足球 C₆₀ 实例、欧拉公式直观证明 |
| [math/equilateral-cross-hand.html](math/equilateral-cross-hand.html) | 斜十字架与手拉手专题（等边三角形三问）：60° 模型常数、万能辅助线等边 △AFM、面积拼图 7:2:4:1；两个可拖拽实验 |

## 主题切换

- 每个页面右上角有 ☾/☀ 圆形按钮，点击在亮色与暗黑主题间切换，选择会被记住
- 未手动选择时自动跟随系统深浅色偏好，并实时响应系统切换
- 支持分享链接强制指定主题：`?theme=dark` 或 `?theme=light`
- A4 打印页在暗黑模式下只暗化背景衬底、柔化纸面，打印输出恒为白纸黑字

## 本地查看

无需构建，直接双击 `index.html` 或用任意静态服务器打开即可。

> AI生成
