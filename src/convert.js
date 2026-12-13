// mark2rich core: Markdown → rich text that survives pasting into any editor.
// Every style is inline (editors drop <style> and class names), structure uses the plainest
// tags every editor knows, and anything editors are known to mangle (task checkboxes, footnote
// markup, emoji images) becomes plain Unicode text. No DOM outside `document` is needed.
(function (global) {
  "use strict";

  const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace";
  const FONTS = {
    keep: "",
    sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'PingFang SC', 'Hiragino Sans', 'Microsoft YaHei', 'Malgun Gothic', sans-serif",
    serif: "Georgia, 'Times New Roman', 'Songti SC', 'Noto Serif CJK SC', serif",
  };
  const LINE = "#d0d7de";
  const SOFT = "#f6f8fa";

  // A small set of the GitHub/Slack shortcodes people actually type.
  const EMOJI = {
    smile: "😄", smiley: "😃", grin: "😁", joy: "😂", laughing: "😆", wink: "😉", blush: "😊",
    heart_eyes: "😍", thinking: "🤔", sweat_smile: "😅", cry: "😢", sob: "😭", scream: "😱",
    sunglasses: "😎", neutral_face: "😐", upside_down_face: "🙃", eyes: "👀", wave: "👋",
    "+1": "👍", thumbsup: "👍", "-1": "👎", thumbsdown: "👎", clap: "👏", pray: "🙏", muscle: "💪",
    ok_hand: "👌", raised_hands: "🙌", point_right: "👉", point_up: "☝️", handshake: "🤝",
    heart: "❤️", fire: "🔥", star: "⭐", sparkles: "✨", tada: "🎉", rocket: "🚀", zap: "⚡",
    bulb: "💡", memo: "📝", pushpin: "📌", link: "🔗", lock: "🔒", key: "🔑", bell: "🔔",
    calendar: "📅", chart_with_upwards_trend: "📈", bar_chart: "📊", books: "📚", book: "📖",
    mag: "🔍", gear: "⚙️", wrench: "🔧", hammer: "🔨", package: "📦", bug: "🐛", computer: "💻",
    email: "📧", phone: "📱", moneybag: "💰", dollar: "💵", gift: "🎁", trophy: "🏆", dart: "🎯",
    warning: "⚠️", no_entry: "⛔", x: "❌", white_check_mark: "✅", heavy_check_mark: "✔️",
    check: "✔️", question: "❓", exclamation: "❗", information_source: "ℹ️", 100: "💯",
    arrow_right: "➡️", arrow_left: "⬅️", arrow_up: "⬆️", arrow_down: "⬇️", hourglass: "⌛",
    coffee: "☕", sunny: "☀️", rainbow: "🌈", seedling: "🌱", earth_americas: "🌎", globe_with_meridians: "🌐",
    red_circle: "🔴", green_circle: "🟢", yellow_circle: "🟡", blue_circle: "🔵", construction: "🚧",
  };

  function emojify(md) {
    // Skip fenced and inline code so `:x:` in code stays as typed.
    return md.split(/(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]*`)/g).map((part, i) =>
      i % 2 ? part : part.replace(/:([a-z0-9_+\-]+):/g, (m, k) => EMOJI[k] || m)).join("");
  }

  function css(el, s) {
    const prev = el.getAttribute("style");
    el.setAttribute("style", prev ? prev.replace(/;?\s*$/, ";") + s : s);
  }

  function listDepth(el) {
    if (el.hasAttribute("data-depth")) return +el.getAttribute("data-depth");
    let d = 0;
    for (let p = el.parentElement; p; p = p.parentElement) if (p.tagName === "UL" || p.tagName === "OL") d++;
    return d;
  }

  // LaTeX is lifted out before marked (which would eat its backslashes and underscores) and put
  // back afterwards as paste-safe rich text (see math.js).
  function parse(md) {
    const M = global.Mark2richMath;
    const { src, found } = M ? M.extract(md || "") : { src: md || "", found: [] };
    const html = global.marked.parse(emojify(src), { gfm: true, breaks: false, async: false });
    return { html: global.DOMPurify.sanitize(html, { ADD_ATTR: ["start"], FORBID_TAGS: ["style", "form"] }), found };
  }

  // opts: { font: keep|sans|serif, divider: line|text, size: number(px) }
  function render(md, opts) {
    opts = Object.assign({ font: "keep", divider: "line", size: 15 }, opts);
    const root = document.createElement("div");
    const parsed = parse(md);
    root.innerHTML = parsed.html;
    if (global.Mark2richMath) global.Mark2richMath.inject(root, parsed.found);
    const doc = root.ownerDocument;

    // Task lists → ☐ / ☑ text. A real <input> never survives a paste.
    root.querySelectorAll("li > input[type=checkbox], li > p > input[type=checkbox]").forEach((box) => {
      const li = box.closest("li");
      const mark = doc.createTextNode(box.checked || box.hasAttribute("checked") ? "☑ " : "☐ ");
      box.replaceWith(mark);
      li.setAttribute("data-task", "1");
      // drop the whitespace marked leaves after the box
      const t = mark.nextSibling;
      if (t && t.nodeType === 3) t.nodeValue = t.nodeValue.replace(/^\s+/, "");
    });
    // A list made only of tasks becomes plain lines: editors would otherwise add a bullet AND a box.
    const depthOf = new Map([...root.querySelectorAll("ul, ol")].map((l) => [l, listDepth(l)]));
    root.querySelectorAll("ul").forEach((ul) => {
      const items = [...ul.children];
      if (!items.length || !items.every((li) => li.getAttribute("data-task"))) return;
      const depth = depthOf.get(ul) || 0;
      const frag = doc.createDocumentFragment();
      items.forEach((li, i) => {
        const nested = [...li.querySelectorAll(":scope > ul, :scope > ol")];
        nested.forEach((n) => n.remove());
        const p = doc.createElement("p");
        p.innerHTML = li.innerHTML.replace(/<\/?p>/g, "").trim();
        const bottom = i === items.length - 1 && !nested.length && !depth ? 12 : 4;
        css(p, `margin:0 0 ${bottom}px ${depth * 24}px;line-height:1.65;`);
        frag.appendChild(p);
        nested.forEach((n) => { n.setAttribute("data-depth", depth + 1); frag.appendChild(n); });
      });
      ul.replaceWith(frag);
    });

    const HEAD = { H1: [1.75, 28, 14], H2: [1.45, 24, 12], H3: [1.22, 20, 10], H4: [1.08, 18, 8], H5: [1, 16, 8], H6: [0.92, 16, 8] };
    root.querySelectorAll("*").forEach((el) => {
      const tag = el.tagName;
      if (HEAD[tag]) {
        const [k, top, bot] = HEAD[tag];
        css(el, `font-size:${Math.round(opts.size * k)}px;font-weight:700;line-height:1.3;margin:${top}px 0 ${bot}px;`);
        return;
      }
      switch (tag) {
        case "P":
          if (!el.getAttribute("style")) css(el, `margin:0 0 12px;line-height:1.65;`);
          if (el.parentElement && el.parentElement.tagName === "LI") el.setAttribute("style", "margin:0;line-height:1.65;");
          break;
        case "UL":
        case "OL": {
          const d = depthOf.has(el) ? depthOf.get(el) : listDepth(el);
          el.removeAttribute("data-depth");
          const type = tag === "UL" ? ["disc", "circle", "square"][d % 3] : ["decimal", "lower-alpha", "lower-roman"][d % 3];
          css(el, `margin:${d ? "4px 0" : "0 0 12px"};padding-left:28px;list-style-type:${type};`);
          // a list lifted out of a task list keeps its indent
          if (d && !el.parentElement.closest("ul, ol")) css(el, `margin-left:${d * 24}px;`);
          break;
        }
        case "LI":
          css(el, "margin:3px 0;line-height:1.65;");
          el.removeAttribute("data-task");
          break;
        case "BLOCKQUOTE":
          css(el, `margin:0 0 12px;padding:2px 0 2px 14px;border-left:4px solid ${LINE};`);
          break;
        case "PRE":
          css(el, `margin:0 0 12px;padding:12px 14px;background:${SOFT};border:1px solid ${LINE};border-radius:6px;font-family:${MONO};font-size:${Math.round(opts.size * 0.86)}px;line-height:1.5;white-space:pre-wrap;word-break:break-word;`);
          break;
        case "CODE":
          if (el.parentElement && el.parentElement.tagName === "PRE") {
            el.removeAttribute("class");
            css(el, `font-family:${MONO};`);
          } else {
            css(el, `font-family:${MONO};font-size:0.9em;background:${SOFT};border:1px solid ${LINE};border-radius:4px;padding:1px 4px;`);
          }
          break;
        case "HR":
          if (opts.divider === "text") {
            const p = doc.createElement("p");
            p.textContent = "────────────";
            css(p, "margin:16px 0;text-align:center;color:#8c959f;letter-spacing:0;");
            el.replaceWith(p);
          } else {
            css(el, `border:0;border-top:1px solid ${LINE};height:0;margin:20px 0;`);
          }
          break;
        case "TABLE":
          css(el, "border-collapse:collapse;margin:0 0 12px;");
          break;
        case "TH":
        case "TD": {
          const align = el.getAttribute("align");
          css(el, `border:1px solid ${LINE};padding:6px 10px;vertical-align:top;${tag === "TH" ? `background:${SOFT};font-weight:700;` : ""}${align ? `text-align:${align};` : tag === "TH" ? "text-align:left;" : ""}`);
          el.removeAttribute("align");
          break;
        }
        case "A":
          css(el, "color:#0969da;text-decoration:underline;");
          break;
        case "IMG":
          css(el, "max-width:100%;height:auto;");
          break;
        case "STRONG":
        case "B":
          css(el, "font-weight:700;");
          break;
        case "EM":
        case "I":
          css(el, "font-style:italic;");
          break;
        case "DEL":
        case "S":
          css(el, "text-decoration:line-through;");
          break;
      }
    });

    // First block keeps no top margin and the last no bottom margin, so the paste leaves no gaps.
    const first = root.firstElementChild;
    if (first) css(first, "margin-top:0;");
    const last = root.lastElementChild;
    if (last && /margin:0 0 12px/.test(last.getAttribute("style") || "")) css(last, "margin-bottom:0;");

    const wrap = doc.createElement("div");
    const font = FONTS[opts.font] || "";
    css(wrap, `${font ? `font-family:${font};` : ""}font-size:${opts.size}px;line-height:1.65;`);
    while (root.firstChild) wrap.appendChild(root.firstChild);
    return wrap;
  }

  // A tidy plain-text version for targets that only take text: bullets as •, numbers kept,
  // tables as tab-separated rows, dividers as a line.
  function toText(node) {
    const out = [];
    const blocks = (el, depth) => {
      for (const c of el.childNodes) {
        if (c.nodeType === 3) { if (c.nodeValue.trim()) out.push(c.nodeValue.trim()); continue; }
        if (c.nodeType !== 1) continue;
        const t = c.tagName;
        if (/^H[1-6]$/.test(t)) out.push("", inline(c), "");
        else if (t === "P" && c.children.length === 1 && c.firstElementChild.hasAttribute("data-display") && !c.textContent.replace(c.firstElementChild.textContent, "").trim())
          out.push(math(c.firstElementChild), "");
        else if (t === "P") out.push(" ".repeat(parseInt((c.style.marginLeft || "0")) / 12 | 0) + inline(c), "");
        else if (t === "UL" || t === "OL") { list(c, depth); if (!depth) out.push(""); }
        else if (t === "BLOCKQUOTE") { const sub = toText(c).split("\n").map((l) => "> " + l); out.push(...sub, ""); }
        else if (t === "PRE") out.push(c.textContent.replace(/\n$/, ""), "");
        else if (t === "HR") out.push("────────────", "");
        else if (t === "TABLE") {
          c.querySelectorAll("tr").forEach((tr) => out.push([...tr.children].map(inline).join("\t")));
          out.push("");
        } else blocks(c, depth);
      }
    };
    const list = (ul, depth) => {
      let n = parseInt(ul.getAttribute("start") || "1", 10);
      for (const li of ul.children) {
        const own = [...li.childNodes].filter((x) => !(x.nodeType === 1 && /^(UL|OL)$/.test(x.tagName)));
        const tmp = document.createElement("div");
        own.forEach((x) => tmp.appendChild(x.cloneNode(true)));
        out.push("  ".repeat(depth) + (ul.tagName === "OL" ? `${n++}. ` : "• ") + inline(tmp));
        li.querySelectorAll(":scope > ul, :scope > ol").forEach((s) => list(s, depth + 1));
      }
    };
    // formulas as linear text: x², (a+b)/2, √(x)
    const math = (m) => global.Mark2richMath.text(m.getAttribute("data-tex"), m.hasAttribute("data-display"));
    const inline = (el) => {
      if (el.querySelector && el.querySelector("[data-tex], br")) {
        el = el.cloneNode(true);
        el.querySelectorAll("[data-tex]").forEach((m) => m.replaceWith(document.createTextNode(math(m))));
        el.querySelectorAll("br").forEach((b) => b.replaceWith(document.createTextNode(" ")));
      }
      return el.textContent.replace(/\s*\n\s*/g, " ").trim();
    };
    blocks(node, 0);
    return out.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n";
  }

  global.Mark2rich = { render, toText, emojify };
})(window);
