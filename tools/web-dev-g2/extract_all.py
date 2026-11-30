import json
import os
import pymupdf

sg = pymupdf.open('دليل الطالب - الصف الثاني - فني تطوير مواقع وبرمجيات-ترم أول-2026.pdf.pdf')
lessons = [
    # Unit 9: Introduction to Web Development
    (1, 9, 1, 'The Web and HTML', 6, 26),
    (2, 9, 2, 'HTML Forms, Tables & Media', 27, 46),
    (3, 9, 3, 'Styling with CSS', 47, 71),
    (4, 9, 4, 'Developer Tools & CSS Layout Properties', 72, 86),
    (5, 9, 5, 'Debugging CSS, Semantic HTML5 & Media Queries', 87, 113),
    # Unit 10: Website Layout
    (6, 10, 1, 'Introducing Flexbox', 118, 138),
    (7, 10, 2, 'CSS Grid Fundamentals', 139, 161),
    (8, 10, 3, 'CSS Grid Placement, Span & Template Areas', 162, 180),
    (9, 10, 4, 'Responsive Layout, Transitions, Animations & Variables', 181, 195),
    (10, 10, 5, 'Project: Styled Blog Website', 196, 225),
    # Unit 11: JavaScript and the DOM
    (11, 11, 1, 'JavaScript Syntax, Fundamentals & Operators', 231, 247),
    (12, 11, 2, 'Conditionals, Loops & Functions', 248, 271),
    (13, 11, 3, 'Arrays, Objects & Introduction to the DOM', 272, 285),
    (14, 11, 4, 'DOM Manipulation & Browser Events', 286, 302),
    (15, 11, 5, 'Methods, ES6 Syntax, OOP & Modules', 303, 331),
    # Unit 12: Bootstrap
    (16, 12, 1, 'Introduction to Bootstrap', 336, 352),
    (17, 12, 2, 'Bootstrap Grid System', 353, 366),
    (18, 12, 3, 'Bootstrap Components', 367, 384),
    (19, 12, 4, 'Bootstrap Plug-ins', 385, 392),
    (20, 12, 5, 'Project: HTML, CSS & Bootstrap Website', 393, 409),
]

out_base = 'books/web-dev-g2/pages'
os.makedirs(out_base, exist_ok=True)
manifest = []
for ch, unit, lnum, title, p1, p2 in lessons:
    d = os.path.join(out_base, f'ch{ch:02d}')
    os.makedirs(d, exist_ok=True)
    chunks = []
    for p in range(p1 - 1, min(p2, len(sg))):
        txt = sg[p].get_text().strip()
        if txt:
            chunks.append(f'<!-- PAGE {p + 1} -->\n{txt}')
    out_path = os.path.join(d, 'text.md')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(f'# Chapter {ch:02d}: Unit {unit} Lesson {lnum} - {title}\nPages {p1}-{p2}\n\n' + '\n\n'.join(chunks))
    manifest.append({'ch': ch, 'unit': unit, 'lesson': lnum, 'title': title, 'pages': f'{p1}-{p2}', 'chars': sum(len(c) for c in chunks)})

pg = pymupdf.open('Practical_Guide_Grade2_S1_Programming.pdf.pdf')
with open(os.path.join(out_base, 'practical_guide.md'), 'w', encoding='utf-8') as f:
    for p in range(min(142, len(pg))):
        txt = pg[p].get_text().strip()
        if txt:
            f.write(f'\n<!-- PG PAGE {p + 1} -->\n{txt}\n')

with open('books/web-dev-g2/chapters_manifest.json', 'w', encoding='utf-8') as f:
    json.dump(manifest, f, indent=2)

print('EXTRACTED', len(manifest), 'chapters')
for m in manifest:
    print(f"ch{m['ch']:02d} | U{m['unit']} L{m['lesson']} | {m['title']} | {m['chars']} chars")
