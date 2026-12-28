from pathlib import Path
root=Path(__file__).resolve().parents[1]
html=(root/'src/index.html').read_text(); js=(root/'src/js/app.js').read_text()
assert html.count('data-filter=')==3
assert "e.key==='Escape'" in js
assert 'lastFocus.element.focus()' in js
assert 'aria-expanded' in html and 'aria-hidden' in html
print('interaction smoke PASS')
