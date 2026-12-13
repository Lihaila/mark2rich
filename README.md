<p align="center"><img src="brand/out/og.png" alt="mark2rich" width="640"></p>

**English** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

# mark2rich

**Markdown to clean rich text, and back. Paste it anywhere.**

Try it: **https://lihaila.com/mark2rich/** (English, 简体中文, 日本語, 한국어). Free and open source, no sign-up.

Text from ChatGPT, Claude, GitHub or your notes is often Markdown. Pasted into Google Docs, Word, Gmail, Notion or Slack, it arrives as `**stars**` and `#` signs, or with broken bullets, missing checkboxes and lost dividers. mark2rich converts it into rich text that keeps its format in any editor, and converts rich text back into clean Markdown.

## Features

- **Markdown → rich text:** type, paste, use the Paste button, or open or drop a `.md` file. A live preview shows exactly what will be copied.
- **Copies safely:** every style is inline (editors throw away stylesheets), lists are real nested lists, checklists become ☐ / ☑, emojis stay Unicode (`:rocket:` shortcodes too), tables keep borders and alignment, and code keeps its monospace and line breaks.
- **Math (LaTeX):** `$…$`, `$$…$$`, `\(…\)` and `\[…\]` become Unicode, italics, superscripts and linear fractions like `(a+b)/2`, so formulas survive editors that drop MathML and images. Converting back gives the LaTeX again.
- **Dividers your way:** a real line, or a `────` text line for editors that drop lines (Slack, LinkedIn).
- **Font:** keep the font of the editor you paste into, or use sans or serif.
- **Rich text → Markdown:** paste from Google Docs, Word, Notion, a web page or an email and get clean Markdown, with headings, lists, links, tables, code and checklists. Google Docs and Word markup is cleaned up first.
- **One-click swap** between the two directions; your content comes along.
- Also: copy as tidy plain text, download `.html` or `.md`, light and dark themes, works on phones.
- **Private:** everything runs in your browser. Your text is never uploaded.

## Run it locally

Requires Python 3 (used only for building).

```bash
python3 build.py                      # writes dist/mark2rich/
cd dist && python3 -m http.server 8000
# open http://localhost:8000/mark2rich/en/
```

The page loads the Inter font from `/fonts/` on lihaila.com. Locally it falls back to the system font.

## Project structure

| Path | What it is |
|---|---|
| `src/convert.js` | Markdown → rich text: marked + DOMPurify, then inline styles and paste-safe structure |
| `src/tomd.js` | Rich text → Markdown: DOMPurify, Google Docs/Word cleanup, Turndown with its own GFM rules |
| `src/app.js`, `src/index.html`, `src/style.css` | The interface |
| `i18n.py` | All page text in four languages, including the examples |
| `build.py` | Builds one static page per language into `dist/mark2rich/` |
| `brand/` | Logo (`logo.svg`) and the script that draws the icons and social card |
| `deploy/deploy.sh` | Builds and uploads to the server (`deploy/deploy.sh user@host`) |

## Built with

- [marked](https://github.com/markedjs/marked) 18.4.1 (MIT)
- [DOMPurify](https://github.com/cure53/DOMPurify) 3.5.1 (Apache-2.0 or MPL-2.0)
- [Turndown](https://github.com/mixmark-io/turndown) 7.2.5 (MIT)

Their licenses are in `src/vendor/`.

## License

[MIT](LICENSE) © 2026 Lihai La LLC. The bundled libraries keep their own licenses.

---

Made by [Lihai La LLC](https://lihaila.com/) · contact@lihaila.com
