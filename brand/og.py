# Draw the link-preview cards (1200x630), one per language: brand row, headline, then a
# before/after: raw Markdown on the left, the clean rich text it becomes on the right.
# Writes brand/out/og-<loc>.png and brand/out/og.png (English). Usage: python3 brand/og.py
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "out")
W, H = 1200, 630
BG, CARD, SUNK = (250, 249, 245), (255, 255, 255), (240, 238, 230)
INK, MUTED, FAINT, LINE = (20, 20, 19), (94, 93, 89), (135, 134, 127), (225, 221, 209)
ACC, PINE = (193, 95, 60), (31, 75, 63)
NOTO_B = os.path.expanduser("~/myProjects/model-auto-selector/og-fonts/NotoSansCJKsc-Bold.otf")
SYS = "/System/Library/Fonts/"

def font(path, index, size):
    return ImageFont.truetype(path, size, index=index)

FONTS = {
    "en": dict(reg=(SYS + "HelveticaNeue.ttc", 0), bold=(SYS + "HelveticaNeue.ttc", 1), md=(SYS + "Menlo.ttc", 0)),
    "cn": dict(reg=(SYS + "Hiragino Sans GB.ttc", 0), bold=(NOTO_B, 0), md=(SYS + "Hiragino Sans GB.ttc", 0)),
    "jp": dict(reg=(SYS + "Hiragino Sans GB.ttc", 0), bold=(NOTO_B, 0), md=(SYS + "Hiragino Sans GB.ttc", 0)),
    "kr": dict(reg=(SYS + "AppleSDGothicNeo.ttc", 0), bold=(NOTO_B, 0), md=(SYS + "AppleSDGothicNeo.ttc", 0)),
}
TEXT = {
    "en": dict(h="Markdown to rich text that pastes clean", sub="And back again. Google Docs, Word, Gmail, Notion, Slack.",
               md="Markdown", rich="Rich text", foot="Free · runs in your browser · lihaila.com/mark2rich",
               lines=["# Weekly update", "Signups up **18%**", "- Shipped onboarding", "  - From search", "- [x] Release notes", "- [ ] Design sign-off"]),
    "cn": dict(h="Markdown转富文本，粘贴不走样", sub="也能反向转换。Word、飞书、语雀、公众号、Google Docs都适用。",
               md="Markdown", rich="富文本", foot="免费 · 在浏览器里完成 · lihaila.com/mark2rich",
               lines=["# 本周进展", "注册量增长**18%**", "- 新引导流程上线", "  - 主要来自搜索", "- [x] 起草更新说明", "- [ ] 设计评审"]),
    "jp": dict(h="Markdownをリッチテキストに。貼っても崩れない", sub="逆変換も。Google ドキュメント、Word、Gmail、Notion、Slack に。",
               md="Markdown", rich="リッチテキスト", foot="無料 · ブラウザ内で完結 · lihaila.com/mark2rich",
               lines=["# 今週の進捗", "登録数 **18%** 増", "- オンボーディング公開", "  - 主に検索から", "- [x] リリースノート", "- [ ] デザイン承認"]),
    "kr": dict(h="마크다운을 서식 텍스트로, 붙여도 깨지지 않게", sub="반대 방향도. Google Docs, Word, Gmail, Notion, Slack에.",
               md="마크다운", rich="서식 있는 텍스트", foot="무료 · 브라우저에서 처리 · lihaila.com/mark2rich",
               lines=["# 이번 주 진행", "가입 **18%** 증가", "- 온보딩 출시", "  - 주로 검색 유입", "- [x] 릴리스 노트", "- [ ] 디자인 승인"]),
}

def tile(size):
    from icons import mark  # same drawing as the app icon
    return mark(2048, False).resize((size, size), Image.LANCZOS)

def rounded(d, box, r, fill, outline=None, width=1):
    d.rounded_rectangle(box, r, fill=fill, outline=outline, width=width)

def card(base, box):
    sh = Image.new("RGBA", base.size, (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((box[0], box[1] + 8, box[2], box[3] + 8), 18, fill=(60, 40, 20, 34))
    base.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)))
    d = ImageDraw.Draw(base)
    rounded(d, box, 18, CARD, LINE, 2)

def runs(d, xy, text, reg, bold, fill_reg, fill_bold):
    """Draw text where **x** is bold; returns end x."""
    x, y = xy
    base = y + reg.getmetrics()[0]  # shared baseline, so bold and regular fonts line up
    parts = text.split("**")
    for i, p in enumerate(parts):
        f, c = (bold, fill_bold) if i % 2 else (reg, fill_reg)
        d.text((x, base), p, font=f, fill=c, anchor="ls")
        x += d.textlength(p, font=f)
    return x

def checkbox(d, x, y, s, done):
    d.rounded_rectangle((x, y, x + s, y + s), 4, outline=MUTED if not done else PINE, width=2, fill=None if not done else (230, 240, 236))
    if done:
        d.line([(x + s * .22, y + s * .52), (x + s * .43, y + s * .72), (x + s * .8, y + s * .3)], fill=PINE, width=3, joint="curve")

def draw(loc):
    T, F = TEXT[loc], FONTS[loc]
    # soft warm glow top-left: blend a solid colour through a blurred mask (no grey fringe)
    base = Image.new("RGB", (W, H), BG)
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).ellipse((-260, -320, 640, 300), fill=255)
    base = Image.composite(Image.new("RGB", (W, H), (244, 226, 216)), base, mask.filter(ImageFilter.GaussianBlur(110)))
    im = base.convert("RGBA")
    d = ImageDraw.Draw(im)

    # brand row
    t = tile(56)
    im.alpha_composite(t, (64, 48))
    nb = font(*FONTS["en"]["bold"], 34)
    x = 136
    for part, col in (("mark", INK), ("2", ACC), ("rich", INK)):
        d.text((x, 58), part, font=nb, fill=col)
        x += d.textlength(part, font=nb)
    d.text((W - 64, 64), "Lihai La", font=font(*FONTS["en"]["bold"], 24), fill=FAINT, anchor="ra")

    # headline + sub
    hsize = 50 if loc == "en" else 46
    hf = font(*F["bold"], hsize)
    while d.textlength(T["h"], font=hf) > W - 128:
        hsize -= 2; hf = font(*F["bold"], hsize)
    d.text((64, 132), T["h"], font=hf, fill=INK)
    sf = font(*F["reg"], 24)
    hb = d.textbbox((64, 132), T["h"], font=hf)
    d.text((64, max(hb[3] + 16, 206)), T["sub"], font=sf, fill=MUTED)

    # before / after cards
    top, bot = 262, 552
    L, R = (64, top, 556, bot), (644, top, 1136, bot)
    card(im, L); card(im, R)
    d = ImageDraw.Draw(im)
    lab = font(*F["bold"], 17)
    d.text((L[0] + 24, top + 18), T["md"].upper() if loc == "en" else T["md"], font=lab, fill=FAINT)
    d.text((R[0] + 24, top + 18), T["rich"].upper() if loc == "en" else T["rich"], font=lab, fill=ACC)
    # arrow
    ay = (top + bot) // 2
    d.ellipse((573, ay - 27, 627, ay + 27), fill=ACC)
    d.line([(588, ay), (612, ay)], fill=(255, 255, 255), width=4)
    d.line([(602, ay - 9), (612, ay), (602, ay + 9)], fill=(255, 255, 255), width=4, joint="curve")

    # left: raw markdown, markers in accent
    mf = font(*F["md"], 22)
    y = top + 58
    for line in T["lines"]:
        x = L[0] + 26
        i = 0
        tokens = []
        s = line
        for mk in ("# ", "- [x] ", "- [ ] ", "  - ", "- "):
            if s.startswith(mk):
                tokens.append((mk, ACC)); s = s[len(mk):]; break
        for j, p in enumerate(s.split("**")):
            if j: tokens.append(("**", ACC))
            tokens.append((p, INK))
        for tx, col in tokens:
            d.text((x, y), tx, font=mf, fill=col)
            x += d.textlength(tx, font=mf)
        y += 38

    # right: the rich text it becomes
    x0, y = R[0] + 26, top + 54
    d.text((x0, y), T["lines"][0][2:], font=font(*F["bold"], 30), fill=INK); y += 48
    rf, bf = font(*F["reg"], 22), font(*F["bold"], 22)
    runs(d, (x0, y), T["lines"][1], rf, bf, INK, INK); y += 38
    for line, indent in ((T["lines"][2][2:], 0), (T["lines"][3][4:], 1)):
        cx = x0 + 8 + indent * 28
        if indent: d.ellipse((cx - 5, y + 9, cx + 5, y + 19), outline=INK, width=2)
        else: d.ellipse((cx - 5, y + 9, cx + 5, y + 19), fill=INK)
        d.text((cx + 18, y), line, font=rf, fill=INK); y += 36
    for line, done in ((T["lines"][4][6:], True), (T["lines"][5][6:], False)):
        checkbox(d, x0, y + 3, 20, done)
        d.text((x0 + 32, y), line, font=rf, fill=INK); y += 36

    d.text((64, 578), T["foot"], font=font(*F["reg"], 22), fill=MUTED)
    return im.convert("RGB")

if __name__ == "__main__":
    import sys
    sys.path.insert(0, HERE)
    os.makedirs(OUT, exist_ok=True)
    for loc in TEXT:
        im = draw(loc)
        im.save(os.path.join(OUT, f"og-{loc}.png"), optimize=True)
        if loc == "en":
            im.save(os.path.join(OUT, "og.png"), optimize=True)
    print("og cards written")
