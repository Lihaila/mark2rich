# mark2rich

Markdown to clean rich text, and rich text back to Markdown. Paste Markdown (or open/drop a `.md` file), preview it, and copy rich
text that keeps bullets, numbered lists, checklists, emojis, tables, code and dividers when pasted into
Google Docs, Word, Gmail, Notion, Slack, Feishu and other editors.

Live: https://lihaila.com/mark2rich/ (en, cn, jp, kr). Static: runs fully in the browser, no backend.

- `src/convert.js`: Markdown → rich text (marked + DOMPurify, then inline styles and paste-safe structure)
- `src/tomd.js`: rich text → Markdown (DOMPurify, Docs/Word cleanup, Turndown with own GFM rules)
- `src/app.js`, `src/index.html`, `src/style.css`: the UI
- `i18n.py`: all page text per locale; `build.py`: writes `dist/mark2rich/`
- `brand/logo.svg`, `brand/icons.py`: logo and raster icons (`brand/out/`)
- `deploy/deploy.sh`: build and rsync to the lihaila.com server

Vendored: marked 18.4.1 (MIT), DOMPurify 3.5.1 (Apache-2.0 / MPL-2.0), Turndown 7.2.5 (MIT), licenses in `src/vendor/`.
