# All page text for mark2rich, per locale. The Chinese copy has no spaces between CJK and Latin
# text, like every other Lihai La app. Keys used only by app.js are listed in CLIENT_KEYS.

LOCALES = ["en", "cn", "jp", "kr"]
HTML_LANG = {"en": "en", "cn": "zh-Hans", "jp": "ja", "kr": "ko"}
LANG_NAME = {"en": "English", "cn": "简体中文", "jp": "日本語", "kr": "한국어"}
LANG_CODE = {"en": "EN", "cn": "中文", "jp": "日本語", "kr": "한국어"}
CLIENT_KEYS = ["copiedMd", "pasteFallback", "pasted", "count", "copied", "copiedShort", "failed", "nothing", "loaded", "tooBig", "sample"]

SAMPLE = {
"en": """# Weekly update ✨

Here's where things stand. **Bold**, *italic*, ~~struck~~, `inline code` and [a link](https://lihaila.com) all paste cleanly.

## Highlights 🚀

- Shipped the new onboarding flow 🎉
- Signups up **18%** week over week
  - Mostly from organic search
  - Referral traffic is flat
- Fixed 12 bugs 🐛

## Next steps

1. Finish the pricing page
2. Run the A/B test on the signup form
3. Write the launch post

### Checklist

- [x] Draft the release notes
- [ ] Get design sign-off
- [ ] Schedule the announcement

---

> "Make it work, make it right, make it fast." — Kent Beck

| Metric | Last week | This week |
|:--|--:|--:|
| Visitors | 12,400 | 14,630 |
| Signups | 310 | 366 |

```js
const greet = (name) => `Hello, ${name}!`;
```
""",
"cn": """# 本周进展 ✨

先说结论。**加粗**、*斜体*、~~删除线~~、`行内代码`和[链接](https://lihaila.com)粘贴后都不会走样。

## 亮点 🚀

- 新的引导流程已上线 🎉
- 注册量环比增长**18%**
  - 主要来自自然搜索
  - 推荐流量持平
- 修复了12个问题 🐛

## 下一步

1. 完成定价页
2. 对注册表单做A/B测试
3. 写好发布文章

### 待办

- [x] 起草更新说明
- [ ] 设计评审通过
- [ ] 安排发布公告

---

> 先让它能用，再让它正确，最后让它更快。——Kent Beck

| 指标 | 上周 | 本周 |
|:--|--:|--:|
| 访客 | 12,400 | 14,630 |
| 注册 | 310 | 366 |

```js
const greet = (name) => `你好，${name}！`;
```
""",
"jp": """# 今週の進捗 ✨

まず結論から。**太字**、*斜体*、~~取り消し線~~、`インラインコード`、[リンク](https://lihaila.com)もそのまま貼り付けられます。

## ハイライト 🚀

- 新しいオンボーディングを公開 🎉
- 登録数が前週比 **18%** 増
  - 主に自然検索から
  - 紹介経由は横ばい
- 不具合を 12 件修正 🐛

## 次のステップ

1. 料金ページを仕上げる
2. 登録フォームで A/B テスト
3. リリース記事を書く

### チェックリスト

- [x] リリースノートの下書き
- [ ] デザインの承認
- [ ] 告知の予約

---

> まず動かし、次に正しくし、それから速くする。— Kent Beck

| 指標 | 先週 | 今週 |
|:--|--:|--:|
| 訪問者 | 12,400 | 14,630 |
| 登録 | 310 | 366 |

```js
const greet = (name) => `こんにちは、${name}さん！`;
```
""",
"kr": """# 이번 주 진행 상황 ✨

결론부터 말하면, **굵게**, *기울임*, ~~취소선~~, `인라인 코드`, [링크](https://lihaila.com)까지 붙여 넣어도 그대로 유지됩니다.

## 주요 성과 🚀

- 새 온보딩 흐름 출시 🎉
- 가입자 전주 대비 **18%** 증가
  - 대부분 자연 검색 유입
  - 추천 유입은 보합
- 버그 12건 수정 🐛

## 다음 단계

1. 요금 페이지 마무리
2. 가입 양식 A/B 테스트
3. 출시 글 작성

### 체크리스트

- [x] 릴리스 노트 초안
- [ ] 디자인 승인
- [ ] 공지 예약

---

> 먼저 돌아가게, 그다음 올바르게, 그리고 빠르게. — Kent Beck

| 지표 | 지난주 | 이번 주 |
|:--|--:|--:|
| 방문자 | 12,400 | 14,630 |
| 가입 | 310 | 366 |

```js
const greet = (name) => `안녕하세요, ${name}님!`;
```
""",
}

S = {
"en": dict(
    theme="Switch colour theme", skip="Skip to content", blurb="Lihai La LLC builds focused AI software tools.", company="Company", kitegeo="KiteGEO", pickwise="Pickwise", about="About", contact="Contact", rights="All rights reserved.", location="United States", 
    mode_label="Direction", mode_md="Markdown → Rich text", mode_rich="Rich text → Markdown", swap_hint="Swap direction (keeps your content)", richtext_in="Rich text", open_html="Open .html", placeholder_rich="Paste rich text here: from Google Docs, Word, Notion, a web page or an email…", drop_hint_rich="Drop an .html or .md file anywhere", empty_md="Your Markdown will appear here.", copy_md="Copy Markdown", copiedMd="Markdown copied", 
    title="mark2rich: Markdown to rich text and back, pastes clean",
    desc="Convert Markdown to rich text and rich text back to Markdown. Paste Markdown or open a .md file and copy clean rich text into Google Docs, Word, Gmail, Notion, Slack or any editor. Bullets, numbered lists, checklists, emojis, tables, code and dividers keep their format. Free, runs in your browser.",
    tagline="Markdown to clean rich text, and back. Paste it anywhere.",
    h1="Convert Markdown to rich text you can paste anywhere",
    lang_label="Language", markdown="Markdown", richtext="Rich text preview", preview_tab="Preview",
    paste="Paste", paste_hint="Paste Markdown from your clipboard (replaces what is here)", pasteFallback="Press ⌘/Ctrl + V to paste", pasted="Pasted from your clipboard", open="Open .md", open_hint="Open a Markdown file (or drop one anywhere)", sample_btn="Example", sample_hint="Load an example",
    clear="Clear", placeholder="Paste or type Markdown here, or drop a .md file…",
    drop_hint="Drop a .md file anywhere", drop="Drop your Markdown file",
    font="Font", font_keep="Editor's", font_keep_hint="Keep the font of the editor you paste into", font_sans="Sans", font_serif="Serif",
    divider="Divider", div_line="Line", div_text="Text", div_line_hint="Dividers as a real line", div_text_hint="Dividers as ──── text (for editors that drop lines, like Slack or LinkedIn)",
    empty="Your formatted text will appear here.",
    copy="Copy rich text", copy_hint="Copy as rich text (⌘/Ctrl + Shift + C)", copy_text="Plain text", copy_text_hint="Copy a tidy plain-text version",
    download="Download as HTML",
    count="{n} words", copied="Copied. Paste anywhere", copiedShort="Copied", failed="Your browser blocked the copy. Select the preview and press ⌘/Ctrl + C.",
    nothing="Nothing to copy yet", loaded="Opened {f}", tooBig="That file is over 5 MB.",
    why_h="Why the paste doesn't break",
    facts=[("Inline styles only", "Editors throw away stylesheets and class names. Every style here sits on the text itself, so it arrives as you see it."),
           ("Real lists", "Bullets and numbers are real lists, nested levels included, so the editor keeps them as lists instead of loose symbols."),
           ("Checklists and emojis as text", "Checkboxes become ☐ and ☑, and emojis (even :rocket: shortcodes) stay plain Unicode, so nothing turns into a broken image."),
           ("Dividers, tables and code", "Choose a line or a ──── text divider; tables keep borders and alignment; code keeps its monospace and line breaks."),
           ("And back again", "Swap the direction to turn rich text from Google Docs, Word, Notion or a web page into clean Markdown: headings, lists, links, tables, code and checklists included.")],
    works="Made for pasting into Google Docs, Microsoft Word, Outlook, Gmail, Apple Notes, Pages, Notion, Confluence, Slack and WordPress.",
    private="Private by design: your text never leaves your browser.",
    privacy="Privacy", terms="Terms",
),
"cn": dict(
    theme="切换深浅色", skip="跳到正文", blurb="Lihai La LLC专注打造AI软件工具。", company="公司", kitegeo="风筝GEO助手", pickwise="慧选", about="关于我们", contact="联系", rights="保留所有权利。", location="美国", 
    mode_label="转换方向", mode_md="Markdown → 富文本", mode_rich="富文本 → Markdown", swap_hint="交换方向（内容会一起带过去）", richtext_in="富文本", open_html="打开.html", placeholder_rich="在这里粘贴富文本：来自Word、飞书、语雀、公众号、Google Docs、Notion、网页或邮件…", drop_hint_rich="可把.html或.md文件拖到页面任意位置", empty_md="转换好的Markdown会显示在这里。", copy_md="复制Markdown", copiedMd="Markdown已复制", 
    title="mark2rich：Markdown与富文本互转，粘贴不走样",
    desc="Markdown与富文本双向互转。粘贴Markdown或打开.md文件，一键复制干净的富文本，粘到Word、飞书、语雀、公众号、石墨、Google Docs、Notion等任何编辑器都不走样。项目符号、编号、待办、表情、表格、代码和分割线格式完整保留。免费，全部在浏览器里完成。",
    tagline="Markdown与富文本双向互转，粘到哪里都不走样。",
    h1="Markdown转富文本，粘贴到任何编辑器都不走样",
    lang_label="语言", markdown="Markdown", richtext="富文本预览", preview_tab="预览",
    paste="粘贴", paste_hint="从剪贴板粘贴Markdown（会替换当前内容）", pasteFallback="请按⌘/Ctrl+V粘贴", pasted="已从剪贴板粘贴", open="打开.md", open_hint="打开Markdown文件（也可以直接拖进来）", sample_btn="示例", sample_hint="载入示例",
    clear="清空", placeholder="在这里粘贴或输入Markdown，也可以拖入.md文件…",
    drop_hint="可把.md文件拖到页面任意位置", drop="松手即可打开Markdown文件",
    font="字体", font_keep="随编辑器", font_keep_hint="沿用你粘贴到的编辑器的字体", font_sans="无衬线", font_serif="衬线",
    divider="分割线", div_line="实线", div_text="文字", div_line_hint="分割线用真实的线", div_text_hint="分割线用────文字（适合会丢掉分割线的编辑器）",
    empty="排好版的内容会显示在这里。",
    copy="复制富文本", copy_hint="复制为富文本（⌘/Ctrl+Shift+C）", copy_text="纯文本", copy_text_hint="复制整理好的纯文本",
    download="下载为HTML",
    count="{n}字", copied="已复制，去粘贴吧", copiedShort="已复制", failed="浏览器拦截了复制。请选中右侧预览，再按⌘/Ctrl+C。",
    nothing="还没有可复制的内容", loaded="已打开{f}", tooBig="文件超过5MB了。",
    why_h="为什么粘贴不会走样",
    facts=[("全部内联样式", "编辑器会丢掉样式表和class。这里每一处样式都写在文字本身上，粘过去就是你看到的样子。"),
           ("真正的列表", "项目符号和编号都是真正的列表，多级嵌套也一样，编辑器会把它们当列表，而不是一堆散落的符号。"),
           ("待办和表情都是文字", "复选框变成☐和☑，表情（包括:rocket:这类短码）保持Unicode字符，不会变成裂掉的图片。"),
           ("分割线、表格和代码", "分割线可选实线或────文字；表格保留边框和对齐；代码保留等宽字体和换行。"),
           ("还能反向转换", "切换方向，就能把Word、飞书、Google Docs、Notion或网页里的富文本转成干净的Markdown，标题、列表、链接、表格、代码和待办都在。")],
    works="适合粘贴到Word、WPS、飞书、语雀、微信公众号、Google Docs、Notion、Gmail、Outlook和Apple备忘录等编辑器。",
    private="隐私优先：你的文字不会离开浏览器。",
    privacy="隐私政策", terms="服务条款",
),
"jp": dict(
    theme="テーマを切り替え", skip="本文へ移動", blurb="Lihai La LLCは、目的に特化したAIソフトウェアツールをつくっています。", company="会社", kitegeo="KiteGEO", pickwise="Pickwise", about="会社概要", contact="お問い合わせ", rights="All rights reserved.", location="米国", 
    mode_label="変換の向き", mode_md="Markdown → リッチテキスト", mode_rich="リッチテキスト → Markdown", swap_hint="向きを入れ替え（内容は引き継がれます）", richtext_in="リッチテキスト", open_html=".html を開く", placeholder_rich="ここにリッチテキストを貼り付け：Google ドキュメント、Word、Notion、Web ページ、メールなどから…", drop_hint_rich=".html か .md ファイルをどこにでもドロップ", empty_md="変換された Markdown がここに表示されます。", copy_md="Markdown をコピー", copiedMd="Markdown をコピーしました", 
    title="mark2rich：Markdown とリッチテキストを相互変換。貼り付けても崩れない",
    desc="Markdown とリッチテキストを相互に変換。Markdown を貼り付けるか .md ファイルを開くと、Google ドキュメント、Word、Gmail、Notion、Slack などにそのまま貼れるきれいなリッチテキストをコピーできます。箇条書き、番号付きリスト、チェックリスト、絵文字、表、コード、区切り線も崩れません。無料、ブラウザ内で完結。",
    tagline="Markdown とリッチテキストを相互変換。どこに貼っても崩れません。",
    h1="Markdown を、どこに貼っても崩れないリッチテキストに変換",
    lang_label="言語", markdown="Markdown", richtext="リッチテキストのプレビュー", preview_tab="プレビュー",
    paste="貼り付け", paste_hint="クリップボードの Markdown を貼り付け（今の内容は置き換わります）", pasteFallback="⌘/Ctrl + V で貼り付けてください", pasted="クリップボードから貼り付けました", open=".md を開く", open_hint="Markdown ファイルを開く（どこにでもドロップ可）", sample_btn="サンプル", sample_hint="サンプルを読み込む",
    clear="クリア", placeholder="ここに Markdown を貼り付けるか入力、または .md ファイルをドロップ…",
    drop_hint=".md ファイルをどこにでもドロップ", drop="Markdown ファイルをドロップ",
    font="フォント", font_keep="貼り付け先", font_keep_hint="貼り付け先エディタのフォントを使う", font_sans="ゴシック", font_serif="明朝",
    divider="区切り線", div_line="線", div_text="文字", div_line_hint="区切り線を実線で", div_text_hint="区切り線を ──── の文字で（線が消えるエディタ向け）",
    empty="整形されたテキストがここに表示されます。",
    copy="リッチテキストをコピー", copy_hint="リッチテキストとしてコピー（⌘/Ctrl + Shift + C）", copy_text="プレーンテキスト", copy_text_hint="整えたプレーンテキストをコピー",
    download="HTML でダウンロード",
    count="{n} 語", copied="コピーしました", copiedShort="コピー済み", failed="ブラウザがコピーをブロックしました。プレビューを選択して ⌘/Ctrl + C を押してください。",
    nothing="まだコピーする内容がありません", loaded="{f} を開きました", tooBig="ファイルが 5 MB を超えています。",
    why_h="貼り付けても崩れない理由",
    facts=[("すべてインラインスタイル", "エディタはスタイルシートやクラス名を捨てます。ここではすべてのスタイルを文字そのものに付けているので、見たままの形で届きます。"),
           ("本物のリスト", "箇条書きも番号も入れ子も本物のリストなので、エディタはばらばらの記号ではなくリストとして扱います。"),
           ("チェックリストと絵文字は文字で", "チェックボックスは ☐ と ☑ に、絵文字（:rocket: などのショートコードも）は Unicode のまま。画像が壊れることはありません。"),
           ("区切り線・表・コード", "区切り線は実線か ──── の文字を選べます。表は罫線と揃えを保ち、コードは等幅と改行を保ちます。"),
           ("逆方向にも", "向きを入れ替えれば、Google ドキュメント、Word、Notion、Web ページのリッチテキストをきれいな Markdown に。見出し、リスト、リンク、表、コード、チェックリストもそのまま。")],
    works="Google ドキュメント、Microsoft Word、Outlook、Gmail、メモ、Pages、Notion、Confluence、Slack、WordPress などへの貼り付けに。",
    private="プライバシー重視：テキストはブラウザの外に出ません。",
    privacy="プライバシー", terms="利用規約",
),
"kr": dict(
    theme="테마 전환", skip="본문으로 건너뛰기", blurb="Lihai La LLC는 목적에 집중한 AI 소프트웨어 도구를 만듭니다.", company="회사", kitegeo="KiteGEO", pickwise="Pickwise", about="회사 소개", contact="문의", rights="All rights reserved.", location="미국", 
    mode_label="변환 방향", mode_md="마크다운 → 서식 텍스트", mode_rich="서식 텍스트 → 마크다운", swap_hint="방향 바꾸기 (내용은 그대로 넘어갑니다)", richtext_in="서식 있는 텍스트", open_html=".html 열기", placeholder_rich="여기에 서식 있는 텍스트를 붙여 넣으세요: Google Docs, Word, Notion, 웹 페이지, 이메일 등에서…", drop_hint_rich=".html 또는 .md 파일을 아무 곳에나 끌어다 놓기", empty_md="변환된 마크다운이 여기에 표시됩니다.", copy_md="마크다운 복사", copiedMd="마크다운을 복사했습니다", 
    title="mark2rich: 마크다운과 서식 있는 텍스트 양방향 변환",
    desc="마크다운과 서식 있는 텍스트를 서로 변환합니다. 마크다운을 붙여 넣거나 .md 파일을 열면 Google Docs, Word, Gmail, Notion, Slack 등 어떤 편집기에도 그대로 붙여 넣을 수 있는 깔끔한 서식 있는 텍스트를 복사합니다. 글머리 기호, 번호 목록, 체크리스트, 이모지, 표, 코드, 구분선이 그대로 유지됩니다. 무료이며 브라우저에서 처리됩니다.",
    tagline="마크다운과 서식 있는 텍스트를 서로 변환. 어디에 붙여도 깨지지 않습니다.",
    h1="마크다운을 어디에나 붙여 넣을 수 있는 서식 있는 텍스트로 변환",
    lang_label="언어", markdown="마크다운", richtext="서식 미리보기", preview_tab="미리보기",
    paste="붙여넣기", paste_hint="클립보드의 마크다운 붙여넣기 (지금 내용은 바뀝니다)", pasteFallback="⌘/Ctrl + V로 붙여 넣으세요", pasted="클립보드에서 붙여 넣었습니다", open=".md 열기", open_hint="마크다운 파일 열기 (아무 곳에나 끌어다 놓아도 됩니다)", sample_btn="예시", sample_hint="예시 불러오기",
    clear="지우기", placeholder="여기에 마크다운을 붙여 넣거나 입력하세요. .md 파일을 끌어다 놓아도 됩니다…",
    drop_hint=".md 파일을 아무 곳에나 끌어다 놓기", drop="마크다운 파일을 놓으세요",
    font="글꼴", font_keep="편집기 글꼴", font_keep_hint="붙여 넣는 편집기의 글꼴 사용", font_sans="고딕", font_serif="명조",
    divider="구분선", div_line="선", div_text="문자", div_line_hint="구분선을 실선으로", div_text_hint="구분선을 ──── 문자로 (선이 사라지는 편집기용)",
    empty="서식이 적용된 텍스트가 여기에 표시됩니다.",
    copy="서식 있는 텍스트 복사", copy_hint="서식 있는 텍스트로 복사 (⌘/Ctrl + Shift + C)", copy_text="일반 텍스트", copy_text_hint="정리된 일반 텍스트 복사",
    download="HTML로 다운로드",
    count="{n} 단어", copied="복사했습니다", copiedShort="복사됨", failed="브라우저가 복사를 막았습니다. 미리보기를 선택하고 ⌘/Ctrl + C를 누르세요.",
    nothing="아직 복사할 내용이 없습니다", loaded="{f} 열림", tooBig="파일이 5MB를 넘습니다.",
    why_h="붙여 넣어도 깨지지 않는 이유",
    facts=[("모두 인라인 스타일", "편집기는 스타일시트와 클래스 이름을 버립니다. 여기서는 모든 스타일을 글자 자체에 넣어, 보이는 그대로 도착합니다."),
           ("진짜 목록", "글머리 기호와 번호, 중첩 단계까지 진짜 목록이라 편집기가 흩어진 기호가 아닌 목록으로 받아들입니다."),
           ("체크리스트와 이모지는 문자로", "체크박스는 ☐와 ☑로, 이모지(:rocket: 같은 단축 코드 포함)는 유니코드 그대로라 깨진 이미지가 되지 않습니다."),
           ("구분선, 표, 코드", "구분선은 실선이나 ──── 문자 중에 고르고, 표는 테두리와 정렬을, 코드는 고정폭 글꼴과 줄바꿈을 유지합니다."),
           ("반대 방향도", "방향을 바꾸면 Google Docs, Word, Notion, 웹 페이지의 서식 있는 텍스트를 깔끔한 마크다운으로 바꿉니다. 제목, 목록, 링크, 표, 코드, 체크리스트까지.")],
    works="Google Docs, Microsoft Word, Outlook, Gmail, Apple 메모, Pages, Notion, Confluence, Slack, WordPress 등에 붙여 넣기 좋습니다.",
    private="개인정보 보호: 텍스트는 브라우저 밖으로 나가지 않습니다.",
    privacy="개인정보처리방침", terms="이용약관",
),
}
for loc in LOCALES:
    S[loc]["sample"] = SAMPLE[loc]
