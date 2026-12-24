# -*- coding: utf-8 -*-
import sys
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
p = r'D:\SourceCode\junior-math-lab'
# assets/README.md
ar = open(p + r'\assets\README.md', encoding='utf-8').read()
ar = ar.replace('│   ├── images/           图片资源（含历史科 149 张题目图）', '│   ├── images/           图片资源（按科目分子目录）')
ar = ar.replace('- 历史科《中国历史第一册》练习部分 149 张题目图存放于本目录', '- 历史科《中国历史第一册》练习部分 149 张题目图存放于 `images/history/`\n- 各科目图片必须放在以科目命名的独立子目录（如 `images/history/`、`images/math/`），避免不同科目同名文件冲突')
open(p + r'\assets\README.md', 'w', encoding='utf-8').write(ar)
print('assets/README.md updated')
# README.md
rd = open(p + r'\README.md', encoding='utf-8').read()
rd = rd.replace('│   ├── images/           图片资源（含历史科 149 张题目图）', '│   ├── images/           图片资源（按科目分子目录：history/ 等）')
rd = rd.replace('assets/images/        149 张题目图（历史科）', 'assets/images/history/   149 张题目图（历史科）')
open(p + r'\README.md', 'w', encoding='utf-8').write(rd)
print('README.md updated')
