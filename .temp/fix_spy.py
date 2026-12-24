# -*- coding: utf-8 -*-
import sys
sys.stdout.reconfigure(encoding='utf-8', errors='replace')
p = r'D:\SourceCode\junior-math-lab\history\chinese-history-book1-practice-2026.html'
s = open(p, encoding='utf-8').read()
old = 'if (window.scrollY + 120 < s.offsetTop + s.offsetHeight) cur = s.id;'
new = 'if (s.offsetTop - window.scrollY <= 140) cur = s.id;'
assert old in s, 'not found'
s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)
print('scroll-spy fixed')
