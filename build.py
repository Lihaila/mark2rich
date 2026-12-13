#!/usr/bin/env python3
"""Build mark2rich into dist/mark2rich/ (served at lihaila.com/mark2rich/).

  dist/mark2rich/index.html          picks a language (cookie `lang`, then browser) and redirects
  dist/mark2rich/<en|cn|jp|kr>/      the app, one static page per language
  dist/mark2rich/assets/             js, css, logo, icons (cache-busted by content hash)

Usage: python3 build.py            (icons are redrawn by brand/icons.py)
"""
import hashlib, html, json, os, shutil
from i18n import LOCALES, HTML_LANG, LANG_NAME, LANG_CODE, CLIENT_KEYS, S

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
OUT = os.path.join(ROOT, "dist", "mark2rich")
URL = "https://lihaila.com/mark2rich"
e = lambda s: html.escape(s, quote=True)

# Same switcher as lihaila.com: a monochrome globe and a short locale label, no flags.
LANG_CODE = {"en": "EN", "cn": "中文", "jp": "日本語", "kr": "한국어"}
GLOBE_SVG = ('<svg class="icon-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
             'stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
             '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/>'
             '<path d="M12 3a13 13 0 0 0 0 18M12 3a13 13 0 0 1 0 18"/></svg>')
SOCIAL = open(os.path.join(SRC, "partials", "social.html")).read().rstrip()  # same links as the lihaila.com footer
LOGO = open(os.path.join(ROOT, "brand", "logo.svg")).read().replace(
    "<svg ", '<svg class="logo" aria-hidden="true" ', 1).replace('id="g"', 'id="m2r-g"').replace("url(#g)", "url(#m2r-g)")


def h(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest()[:10]


def main():
    shutil.rmtree(OUT, ignore_errors=True)
    assets = os.path.join(OUT, "assets")
    os.makedirs(assets)
    for f in ["app.js", "math.js", "convert.js", "tomd.js", "style.css"]:
        shutil.copy(os.path.join(SRC, f), assets)
    shutil.copy(os.path.join(SRC, "vendor", "marked.js"), assets)
    shutil.copy(os.path.join(SRC, "vendor", "purify.js"), assets)
    shutil.copy(os.path.join(SRC, "vendor", "turndown.js"), assets)
    for f in os.listdir(os.path.join(ROOT, "brand", "out")):
        shutil.copy(os.path.join(ROOT, "brand", "out", f), assets)
    shutil.copy(os.path.join(ROOT, "brand", "logo.svg"), assets)
    ver = {k: h(os.path.join(assets, f)) for k, f in
           [("v_css", "style.css"), ("v_app", "app.js"), ("v_math", "math.js"), ("v_convert", "convert.js"), ("v_marked", "marked.js"), ("v_purify", "purify.js"), ("v_turndown", "turndown.js"), ("v_tomd", "tomd.js")]}

    tpl = open(os.path.join(SRC, "index.html")).read()
    hreflang = "\n".join(f'<link rel="alternate" hreflang="{HTML_LANG[l]}" href="{URL}/{l}/">' for l in LOCALES)
    hreflang += f'\n<link rel="alternate" hreflang="x-default" href="{URL}/">'
    for loc in LOCALES:
        T = S[loc]
        menu = "".join(f'<a href="/mark2rich/{l}/" lang="{HTML_LANG[l]}" hreflang="{HTML_LANG[l]}" data-loc="{l}"'
                       f'{" aria-current=\"true\"" if l == loc else ""}><span>{LANG_NAME[l]}</span><span class="lang-tag">{LANG_CODE[l]}</span></a>' for l in LOCALES)
        facts = "".join(f"<li><b>{e(a)}</b>{e(b)}</li>" for a, b in T["facts"])
        org = {"@type": "Organization", "name": "Lihai La LLC", "url": "https://lihaila.com/",
               "logo": "https://lihaila.com/attached_assets/products/mark2rich-icon.png"}
        ld = {"@context": "https://schema.org", "@type": "WebApplication", "name": "mark2rich",
              "alternateName": T["h1"], "url": f"{URL}/{loc}/", "description": T["desc"], "inLanguage": HTML_LANG[loc],
              "image": f"{URL}/assets/og-{loc}.png", "applicationCategory": "UtilitiesApplication",
              "operatingSystem": "Any (web browser)", "browserRequirements": "Requires JavaScript",
              "isAccessibleForFree": True, "featureList": [a for a, _ in T["facts"]],
              "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
              "publisher": org, "author": org,
              "sameAs": ["https://github.com/Lihaila/mark2rich"]}
        faqld = {"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": HTML_LANG[loc],
                 "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": ans}}
                                for q, ans in T["faq"]]}
        faq_html = "".join(f"<details><summary>{e(q)}</summary><p>{e(ans)}</p></details>" for q, ans in T["faq"])
        vals = dict(ver, html_lang=HTML_LANG[loc], loc=loc, site_loc=loc, hreflang=hreflang, logo=LOGO,
                    flag=f'{GLOBE_SVG}<span class="lang-code">{LANG_CODE[loc]}</span>', social=SOCIAL, lang_menu=menu, facts=facts,
                    ldjson=json.dumps(ld, ensure_ascii=False).replace("</", "<\\/"),
                    faqld=json.dumps(faqld, ensure_ascii=False).replace("</", "<\\/"), faq_html=faq_html,
                    og_locale={"en": "en_US", "cn": "zh_CN", "jp": "ja_JP", "kr": "ko_KR"}[loc],
                    i18n_json=json.dumps(dict({k: T[k] for k in CLIENT_KEYS}, samples=[S[l]["sample"] for l in LOCALES]), ensure_ascii=False).replace("</", "<\\/"))
        page = tpl
        for k, v in vals.items():
            page = page.replace("{{" + k + "}}", str(v))
        for k, v in T.items():
            if isinstance(v, str):
                page = page.replace("{{" + k + "}}", e(v))
        assert "{{" not in page, [l for l in page.splitlines() if "{{" in l][:3]
        os.makedirs(os.path.join(OUT, loc))
        open(os.path.join(OUT, loc, "index.html"), "w").write(page)

    # /mark2rich/ → the visitor's language: a saved pick (the site-wide `lang` cookie), else the browser's.
    links = " · ".join(f'<a href="/mark2rich/{l}/" hreflang="{HTML_LANG[l]}">{LANG_NAME[l]}</a>' for l in LOCALES)
    open(os.path.join(OUT, "index.html"), "w").write(f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>{e(S["en"]["title"])}</title>
<meta name="description" content="{e(S["en"]["desc"])}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="/mark2rich/assets/logo.svg" type="image/svg+xml">
<link rel="canonical" href="{URL}/">
<!-- Link previews: X, Slack and others read these without running the redirect script. -->
<meta property="og:type" content="website">
<meta property="og:site_name" content="Lihai La">
<meta property="og:title" content="{e(S["en"]["title"])}">
<meta property="og:description" content="{e(S["en"]["desc"])}">
<meta property="og:url" content="{URL}/">
<meta property="og:image" content="{URL}/assets/og-en.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@LihaiLaLLC">
<meta name="twitter:title" content="{e(S["en"]["title"])}">
<meta name="twitter:description" content="{e(S["en"]["desc"])}">
<meta name="twitter:image" content="{URL}/assets/og-en.png">
{hreflang}
<script>(function(){{var L=["en","cn","jp","kr"],m=document.cookie.match(/(?:^|; )lang=(\\w+)/),c=m&&L.indexOf(m[1])>=0?m[1]:null;
if(!c){{var n=(navigator.languages&&navigator.languages[0]||navigator.language||"en").toLowerCase();c=n.indexOf("zh")==0?"cn":n.indexOf("ja")==0?"jp":n.indexOf("ko")==0?"kr":"en";}}
location.replace("/mark2rich/"+c+"/"+location.search+location.hash);}})();</script>
</head><body style="font-family:system-ui,sans-serif;padding:40px;text-align:center">
<p><b>mark2rich</b></p><p>{links}</p></body></html>
""")
    print("built", OUT)


if __name__ == "__main__":
    main()
