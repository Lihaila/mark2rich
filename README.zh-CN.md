<p align="center"><img src="brand/out/og.png" alt="mark2rich" width="640"></p>

[English](README.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

# mark2rich

**Markdown与富文本互转，粘到哪里都不走样。**

在线使用：**https://lihaila.com/mark2rich/cn/**（简体中文、English、日本語、한국어）。免费开源，无需注册。

从ChatGPT、Claude、GitHub或笔记里复制出来的文字，很多是Markdown。直接粘到Word、飞书、语雀、公众号、Google Docs或Notion里，常常满屏都是`**星号**`和`#`号，项目符号乱掉、待办框消失、分割线不见。mark2rich把它转成在任何编辑器里都不走样的富文本，也能把富文本转回干净的Markdown。

## 功能

- **Markdown → 富文本：**直接输入、粘贴、点「粘贴」按钮，或打开、拖入`.md`文件。右侧实时预览，看到的就是复制出去的样子。
- **粘贴不走样：**所有样式都写在文字本身上（编辑器会丢掉样式表）；列表是真正的多级列表；待办变成☐/☑；表情保持Unicode字符（包括`:rocket:`这类短码）；表格保留边框和对齐；代码保留等宽字体和换行。
- **数学公式（LaTeX）：**`$…$`、`$$…$$`、`\(…\)`和`\[…\]`会转成Unicode符号、斜体、上下标和`(a+b)/2`这样的线性分式，在丢掉MathML和图片的编辑器里也不走样。反向转换时还原成LaTeX。
- **分割线可选：**真实的线，或用`────`文字表示（适合会丢掉分割线的编辑器）。
- **字体：**沿用你粘贴到的编辑器的字体，或选无衬线、衬线。
- **富文本 → Markdown：**从Word、飞书、Google Docs、Notion、网页或邮件里粘贴，得到干净的Markdown，标题、列表、链接、表格、代码和待办都在。会先清理Google Docs和Word带来的多余标记。
- **一键切换方向**，内容会一起带过去。
- 另外：可复制整理好的纯文本，可下载`.html`或`.md`，支持浅色和深色主题，手机上也能用。
- **隐私：**全部在浏览器里完成，你的文字不会上传。

## 本地运行

需要Python 3（只用于构建）。

```bash
python3 build.py                      # 生成 dist/mark2rich/
cd dist && python3 -m http.server 8000
# 打开 http://localhost:8000/mark2rich/cn/
```

页面的Inter字体来自lihaila.com的`/fonts/`，本地运行时会使用系统字体。

## 项目结构

| 路径 | 说明 |
|---|---|
| `src/convert.js` | Markdown → 富文本：marked + DOMPurify，再加上内联样式和适合粘贴的结构 |
| `src/tomd.js` | 富文本 → Markdown：DOMPurify、清理Google Docs/Word标记、Turndown及自定义GFM规则 |
| `src/app.js`、`src/index.html`、`src/style.css` | 界面 |
| `i18n.py` | 四种语言的全部页面文字，包括示例 |
| `build.py` | 为每种语言生成一个静态页面，输出到`dist/mark2rich/` |
| `brand/` | Logo（`logo.svg`）以及绘制图标和分享卡片的脚本 |
| `deploy/deploy.sh` | 构建并上传到服务器（`deploy/deploy.sh user@host`） |

## 使用的开源项目

- [marked](https://github.com/markedjs/marked) 18.4.1（MIT）
- [DOMPurify](https://github.com/cure53/DOMPurify) 3.5.1（Apache-2.0或MPL-2.0）
- [Turndown](https://github.com/mixmark-io/turndown) 7.2.5（MIT）

各自的许可证在`src/vendor/`里。

## 许可证

[MIT](LICENSE) © 2026 Lihai La LLC。内置的第三方库沿用各自的许可证。

---

由[Lihai La LLC](https://lihaila.com/cn/)出品 · contact@lihaila.com
