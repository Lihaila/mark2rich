// mark2rich reverse: rich text (HTML from Google Docs, Word, Notion, web pages…) → clean Markdown.
// The HTML is sanitized, then normalized (editors express bold/italic/strike as styled <span>s,
// Google Docs wraps everything in a bold-looking <b>, Word adds o:p and mso junk), then Turndown
// with our own GFM rules: tables (with or without a header row), strikethrough, checklists.
(function (global) {
  "use strict";

  const EMOJI_ALT = /^(:[a-z0-9_+\-]+:|[\p{Extended_Pictographic}‍️\u{1f3fb}-\u{1f3ff}\u{1f1e6}-\u{1f1ff}]+)$/u;

  function clean(html) {
    const safe = global.DOMPurify.sanitize(html, {
      FORBID_TAGS: ["style", "script", "form", "input", "button", "select", "textarea", "meta", "link", "title"],
      ADD_ATTR: ["checked"],
      KEEP_CONTENT: true,
    });
    const root = document.createElement("div");
    root.innerHTML = safe;
    const doc = root.ownerDocument;
    const unwrap = (el) => el.replaceWith(...el.childNodes);

    // Google Docs: <b style="font-weight:normal" id="docs-internal-guid-…"> around everything.
    root.querySelectorAll("b[id^='docs-internal-guid'], b[style*='font-weight:normal'], b[style*='font-weight: normal']").forEach(unwrap);
    // Word: o:p and empty mso paragraphs.
    root.querySelectorAll("o\\:p").forEach(unwrap);

    // Emoji images (Slack, GitHub, Twitter, Notion) → their text.
    root.querySelectorAll("img").forEach((img) => {
      const alt = (img.getAttribute("alt") || "").trim();
      if (alt && EMOJI_ALT.test(alt)) img.replaceWith(doc.createTextNode(alt));
    });

    // Styled spans → semantic tags so Turndown sees them.
    root.querySelectorAll("span[style], font[style]").forEach((el) => {
      const s = el.getAttribute("style").toLowerCase().replace(/\s+/g, "");
      const w = /font-weight:(bold|bolder|[6-9]00)/.test(s);
      const i = /font-style:italic/.test(s);
      const x = /text-decoration[^;]*line-through/.test(s);
      const mono = /font-family:[^;]*(courier|consolas|monaco|menlo|monospace|sfmono)/.test(s);
      let inner = el;
      for (const [on, tag] of [[mono, "code"], [x, "del"], [i, "em"], [w, "strong"]]) {
        if (!on) continue;
        const t = doc.createElement(tag);
        while (inner.firstChild) t.appendChild(inner.firstChild);
        inner.appendChild(t);
        inner = t;
      }
    });
    // Headings already bold: drop the redundant strong/b inside them.
    root.querySelectorAll("h1 strong, h2 strong, h3 strong, h4 strong, h5 strong, h6 strong, h1 b, h2 b, h3 b, h4 b, h5 b, h6 b").forEach(unwrap);
    // Paragraphs inside list items and table cells add blank lines in Markdown.
    root.querySelectorAll("li > p:only-child, td > p, th > p").forEach((p) => {
      if (p.nextElementSibling && p.parentElement.tagName !== "LI") p.after(doc.createElement("br"));
      unwrap(p);
    });
    // Divider written as text (────, ———, ***, · · ·) → real hr.
    root.querySelectorAll("p, div").forEach((p) => {
      if (!p.children.length && /^\s*([─━—–\-_*·•=~]\s*){3,}$/.test(p.textContent)) p.replaceWith(doc.createElement("hr"));
    });
    return root;
  }

  function service() {
    const td = new global.TurndownService({
      headingStyle: "atx", hr: "---", bulletListMarker: "-", codeBlockStyle: "fenced",
      emDelimiter: "*", strongDelimiter: "**", linkStyle: "inlined", br: "  ",
    });
    td.remove(["script", "style", "noscript", "head"]);

    td.addRule("strike", {
      filter: ["del", "s", "strike"],
      replacement: (c) => (c.trim() ? `~~${c}~~` : c),
    });
    // Checkboxes, real or written as ☐ ☑ ✅.
    td.addRule("taskInput", {
      filter: (n) => n.nodeName === "INPUT" && n.type === "checkbox",
      replacement: (c, n) => (n.checked || n.hasAttribute("checked") ? "[x] " : "[ ] "),
    });
    // A paragraph that is a checklist line (☐/☑) → "- [ ] text".
    td.addRule("taskLine", {
      filter: (n) => (n.nodeName === "P" || n.nodeName === "DIV") && /^\s*[☐☑☒]/u.test(n.textContent) && !n.querySelector("p, div, li"),
      replacement: (c) => {
        const done = /^\s*(☑|☒)/u.test(c);
        return "\n- [" + (done ? "x" : " ") + "] " + c.replace(/^\s*(☐|☑|☒)\s*/u, "").trim() + "\n";
      },
    });
    // List items as "- item" / "1. item" (Turndown pads to "-   item"); ☐/☑ prefixes become tasks.
    td.addRule("listItem", {
      filter: "li",
      replacement: (c, n, o) => {
        const p = n.parentNode;
        let prefix = o.bulletListMarker + " ";
        if (p && p.nodeName === "OL") {
          const start = parseInt(p.getAttribute("start") || "1", 10);
          prefix = start + [...p.children].indexOf(n) + ". ";
        }
        let body = c.replace(/^\n+/, "").replace(/\n+$/, "\n");
        const task = body.match(/^\s*(☐|☑|☒|\[[ x]\])\s*/u);
        if (task && prefix === o.bulletListMarker + " ") {
          prefix += /☑|☒|\[x\]/.test(task[1]) ? "[x] " : "[ ] ";
          body = body.slice(task[0].length);
        }
        const pad = " ".repeat(Math.min(prefix.length, 4));
        body = body.replace(/\n(?=.)/g, "\n" + pad);
        return prefix + body + (n.nextSibling && !/\n$/.test(body) ? "\n" : "");
      },
    });
    // Tables: always a GFM table, first row as the header when there is no <th>.
    const cell = (c) => " " + c.replace(/\n+/g, " ").replace(/\|/g, "\\|").trim() + " |";
    td.addRule("tableCell", { filter: ["th", "td"], replacement: (c, n) => (n.previousElementSibling ? "" : "|") + cell(c) });
    td.addRule("tableRow", {
      filter: "tr",
      replacement: (c, n) => {
        let out = "\n" + c;
        const table = n.closest("table");
        if (table && table.querySelector("tr") === n) {
          const cols = [...n.children];
          out += "\n|" + cols.map((col) => {
            const a = (col.getAttribute("align") || col.style.textAlign || "").toLowerCase();
            return a === "center" ? " :-: |" : a === "right" ? " --: |" : " --- |";
          }).join("");
        }
        return out;
      },
    });
    td.addRule("table", { filter: "table", replacement: (c) => "\n\n" + c.replace(/\n+/g, "\n").trim() + "\n\n" });
    td.addRule("tableParts", { filter: ["thead", "tbody", "tfoot", "colgroup", "col", "caption"], replacement: (c) => c });
    // Formulas made by mark2rich carry their LaTeX: give it back.
    td.addRule("math", {
      filter: (n) => n.nodeType === 1 && n.hasAttribute("data-tex"),
      replacement: (c, n) => {
        const tex = n.getAttribute("data-tex");
        return n.hasAttribute("data-display") ? `\n\n$$\n${tex}\n$$\n\n` : `$${tex}$`;
      },
    });
    // Images keep alt + src; data: images are too big for Markdown, keep the alt only.
    td.addRule("img", {
      filter: "img",
      replacement: (c, n) => {
        const src = n.getAttribute("src") || "", alt = (n.getAttribute("alt") || "").replace(/[\[\]]/g, "");
        if (!src || src.startsWith("data:")) return alt ? `[${alt}]` : "";
        return `![${alt}](${src})`;
      },
    });
    // Monospace paragraphs from Docs/Word that are really code blocks.
    td.addRule("preNoCode", {
      filter: (n) => n.nodeName === "PRE" && !n.querySelector("code"),
      replacement: (c, n) => "\n\n```\n" + n.textContent.replace(/\n$/, "") + "\n```\n\n",
    });
    return td;
  }

  let td;
  function toMarkdown(html) {
    td = td || service();
    const md = td.turndown(clean(html));
    return md
      .replace(/ /g, " ")
      .replace(/[ \t]+$/gm, (m) => (m === "  " ? m : ""))
      .replace(/\n{3,}/g, "\n\n")
      .trim() + "\n";
  }

  global.Mark2rich = Object.assign(global.Mark2rich || {}, { toMarkdown });
})(window);
