# assets · 全站统一资源文件夹

不同类别的公告资源统一放在这里，页面按相对路径引用：

- `images/` —— 图片资源（png / jpg / svg / webp）
- `ts/` —— TypeScript 资源（.ts 模块，按需编译或仅作源码存档）

约定：页面引用统一写 `../assets/images/xxx.png`（math/history 下的页面）或 `assets/images/xxx.png`（根级页面）。
- 历史科《中国历史第一册》练习部分 149 张题目图存放于 `images/history/`
- 各科目图片必须放在以科目命名的独立子目录（如 `images/history/`、`images/math/`），避免不同科目同名文件冲突
