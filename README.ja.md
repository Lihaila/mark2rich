<p align="center"><img src="brand/out/og.png" alt="mark2rich" width="640"></p>

[English](README.md) · [简体中文](README.zh-CN.md) · **日本語** · [한국어](README.ko.md)

# mark2rich

**Markdown とリッチテキストを相互変換。どこに貼っても崩れません。**

今すぐ使う：**https://lihaila.com/mark2rich/jp/**（日本語、English、简体中文、한국어）。無料・オープンソース、登録不要。

ChatGPT、Claude、GitHub、メモからコピーした文章の多くは Markdown です。そのまま Google ドキュメント、Word、Gmail、Notion、Slack に貼ると、`**アスタリスク**` や `#` が残ったり、箇条書きが崩れたり、チェックボックスや区切り線が消えたりします。mark2rich は、どのエディタでも崩れないリッチテキストに変換し、リッチテキストからきれいな Markdown にも戻せます。

## 機能

- **Markdown → リッチテキスト：** 入力、貼り付け、「貼り付け」ボタン、または `.md` ファイルを開くかドロップ。ライブプレビューで、コピーされる内容をそのまま確認できます。
- **崩れずにコピー：** スタイルはすべて文字そのものに付けます（エディタはスタイルシートを捨てるため）。リストは本物の入れ子リスト、チェックリストは ☐ / ☑、絵文字は Unicode のまま（`:rocket:` などのショートコードも）、表は罫線と揃えを保ち、コードは等幅と改行を保ちます。
- **数式（LaTeX）：** `$…$`、`$$…$$`、`\(…\)`、`\[…\]` を Unicode 記号、斜体、上付き・下付き、`(a+b)/2` のような一行の分数に変換。MathML や画像を捨てるエディタでも崩れません。逆変換では LaTeX に戻ります。
- **区切り線を選べる：** 実線、または線が消えるエディタ（Slack、LinkedIn）向けに `────` の文字で。
- **フォント：** 貼り付け先エディタのフォントを使うか、ゴシック・明朝を選べます。
- **リッチテキスト → Markdown：** Google ドキュメント、Word、Notion、Web ページ、メールから貼り付けると、見出し、リスト、リンク、表、コード、チェックリストを含むきれいな Markdown に。Google ドキュメントと Word の余分なマークアップは先に取り除きます。
- **ワンクリックで向きを入れ替え。** 内容はそのまま引き継がれます。
- そのほか：整えたプレーンテキストでコピー、`.html` / `.md` のダウンロード、ライト / ダークテーマ、スマートフォン対応。
- **プライバシー：** すべてブラウザ内で処理します。テキストがアップロードされることはありません。

## ローカルで動かす

Python 3 が必要です（ビルドにのみ使用）。

```bash
python3 build.py                      # dist/mark2rich/ を生成
cd dist && python3 -m http.server 8000
# http://localhost:8000/mark2rich/jp/ を開く
```

Inter フォントは lihaila.com の `/fonts/` から読み込むため、ローカルではシステムフォントで表示されます。

## プロジェクト構成

| パス | 内容 |
|---|---|
| `src/convert.js` | Markdown → リッチテキスト：marked + DOMPurify に、インラインスタイルと貼り付けに強い構造を加えたもの |
| `src/tomd.js` | リッチテキスト → Markdown：DOMPurify、Google ドキュメント / Word の整理、独自 GFM ルール付きの Turndown |
| `src/app.js`、`src/index.html`、`src/style.css` | 画面 |
| `i18n.py` | 4 言語のページ文言（サンプルを含む） |
| `build.py` | 言語ごとに静的ページを 1 つずつ `dist/mark2rich/` に生成 |
| `brand/` | ロゴ（`logo.svg`）と、アイコン・SNS 用カードを描くスクリプト |
| `deploy/deploy.sh` | ビルドしてサーバーへアップロード（`deploy/deploy.sh user@host`） |

## 使用しているオープンソース

- [marked](https://github.com/markedjs/marked) 18.4.1（MIT）
- [DOMPurify](https://github.com/cure53/DOMPurify) 3.5.1（Apache-2.0 または MPL-2.0）
- [Turndown](https://github.com/mixmark-io/turndown) 7.2.5（MIT）

各ライセンスは `src/vendor/` にあります。

## ライセンス

[MIT](LICENSE) © 2026 Lihai La LLC。同梱のライブラリはそれぞれのライセンスに従います。

---

開発：[Lihai La LLC](https://lihaila.com/jp/) · contact@lihaila.com
