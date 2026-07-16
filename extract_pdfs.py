from pathlib import Path
import os
try:
    import pymupdf as fitz
except ImportError:
    import fitz

os.chdir(r'd:\Program Files\VS Projects\NusaLink')
for f in Path('.').glob('*.pdf'):
    doc = fitz.open(f)
    text = ''.join(page.get_text() for page in doc)
    Path(f.stem + '.txt').write_text(text, encoding='utf-8')
    print('wrote', f.name)
