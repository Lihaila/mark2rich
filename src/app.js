// mark2rich UI. Two directions:
//   md   Markdown (textarea #md)        → rich-text preview (#out)   → copy rich text
//   rich rich text (contenteditable #rich) → Markdown (#mdOut)       → copy Markdown
// The swap button carries the content across, so a round trip is one click each way.
(function () {
  "use strict";
  const T = window.M2R_I18N; // strings for this page's language, injected by build.py
  const $ = (s) => document.querySelector(s);
  const md = $("#md"), out = $("#out"), rich = $("#rich"), mdOut = $("#mdOut");
  const drop = $("#drop"), file = $("#file"), toast = $("#toast"), body = document.body;
  const KEY = "m2r.md", RKEY = "m2r.rich", OPT = "m2r.opts", MODE = "m2r.mode";
  // "Still the untouched example" flags, one per box. An example follows the page language;
  // anything the user typed, pasted or opened is kept as is in every language.
  const EX = { md: "m2r.md.ex", rich: "m2r.rich.ex" };
  const safeJSON = (s) => { try { return JSON.parse(s) || {}; } catch { return {}; } };
  const store = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* quota or private mode */ } };

  let mode = location.hash === "#to-md" ? "rich" : location.hash === "#to-rich" ? "md" : (localStorage.getItem(MODE) === "rich" ? "rich" : "md");

  // ---- options (md → rich) --------------------------------------------------------------
  const opts = Object.assign({ font: "keep", divider: "line" }, safeJSON(localStorage.getItem(OPT)));
  document.querySelectorAll("[data-opt]").forEach((g) => {
    const name = g.dataset.opt;
    g.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.v === opts[name]);
      b.addEventListener("click", () => {
        opts[name] = b.dataset.v;
        g.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        store(OPT, JSON.stringify(opts));
        update();
      });
    });
  });

  // ---- render ---------------------------------------------------------------------------
  let rendered = null;
  const CJK = /[぀-ヿ㐀-鿿가-힯]/g;
  function count(text) {
    // words for Latin text, characters for CJK (each CJK run would otherwise count as one word)
    const words = (text.match(/[\p{L}\p{N}]+/gu) || []).length;
    const cjk = (text.match(CJK) || []).length;
    const runs = (text.match(/[぀-ヿ㐀-鿿가-힯]+/g) || []).length;
    $("#count").textContent = T.count.replace("{n}", (words + cjk - runs).toLocaleString());
  }
  function update() {
    if (mode === "md") {
      rendered = Mark2rich.render(md.value, opts);
      out.replaceChildren(rendered.cloneNode(true));
      count(md.value);
      body.classList.toggle("empty", !md.value.trim());
    } else {
      const has = rich.textContent.trim() || rich.querySelector("img, hr, table");
      mdOut.value = has ? Mark2rich.toMarkdown(rich.innerHTML) : "";
      count(rich.innerText || "");
      body.classList.toggle("empty", !has);
      rich.classList.toggle("blank", !has);
    }
  }

  let timer;
  const later = () => { clearTimeout(timer); timer = setTimeout(() => { update(); save(); }, 120); };
  const save = () => mode === "md" ? store(KEY, md.value) : store(RKEY, rich.innerHTML.length < 2e6 ? rich.innerHTML : null);
  md.addEventListener("input", () => { store(EX.md, null); later(); });
  rich.addEventListener("input", () => { store(EX.rich, null); later(); });
  const sampleRich = (t) => Mark2rich.render(t, { font: "keep" }).innerHTML;
  // Tab indents inside the Markdown editor instead of leaving it.
  md.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    document.execCommand("insertText", false, "  ");
  });
  // Pasting into the rich box: keep the HTML (sanitized), never scripts or styles.
  rich.addEventListener("paste", (e) => {
    const html = e.clipboardData.getData("text/html");
    const text = e.clipboardData.getData("text/plain");
    e.preventDefault();
    if (html) insertRich(DOMPurify.sanitize(html, { FORBID_TAGS: ["style", "script", "meta", "link", "title", "form"] }));
    else insertRich(Mark2rich.render(text, {}).innerHTML); // plain text (maybe Markdown): show it formatted
  });
  function insertRich(html) {
    rich.focus();
    if (!document.execCommand("insertHTML", false, html)) rich.insertAdjacentHTML("beforeend", html);
    later();
  }
  function setRich(html, isExample) {
    store(EX.rich, isExample ? "1" : null);
    rich.innerHTML = DOMPurify.sanitize(html, { FORBID_TAGS: ["style", "script", "meta", "link", "title", "form"] });
    rich.scrollTop = 0;
    store(RKEY, rich.innerHTML);
    update();
  }
  function setText(txt, isExample) {
    store(EX.md, isExample ? "1" : null);
    md.value = txt;
    md.focus();
    md.setSelectionRange(0, 0);
    md.scrollTop = 0;
    store(KEY, txt);
    update();
  }

  // ---- direction ------------------------------------------------------------------------
  function setMode(m, carry) {
    if (carry && m !== mode) {
      // take the current result across so a round trip is one click
      // an untouched example arrives as this language's example, not a converted copy
      if (m === "rich" && md.value.trim()) {
        const ex = localStorage.getItem(EX.md) === "1";
        setRichSilently(ex ? sampleRich(T.sample) : Mark2rich.render(md.value, { font: "keep" }).innerHTML, ex);
      }
      if (m === "md" && mdOut.value.trim()) {
        const ex = localStorage.getItem(EX.rich) === "1";
        md.value = ex ? T.sample : mdOut.value;
        store(KEY, md.value);
        store(EX.md, ex ? "1" : null);
      }
    }
    mode = m;
    body.dataset.mode = m;
    store(MODE, m);
    document.querySelectorAll(".mode [data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === m));
    document.querySelectorAll("[data-md]").forEach((l) => { l.textContent = l.dataset[m === "md" ? "md" : "rich"]; l.dataset.label = l.textContent; });
    file.accept = m === "md" ? ".md,.markdown,.mdown,.mkd,.txt,text/markdown,text/plain" : ".html,.htm,.md,.markdown,.txt,text/html,text/markdown,text/plain";
    history.replaceState(null, "", m === "rich" ? "#to-md" : location.pathname + location.search);
    update();
  }
  function setRichSilently(html, isExample) {
    store(EX.rich, isExample ? "1" : null);
    rich.innerHTML = DOMPurify.sanitize(html);
    store(RKEY, rich.innerHTML);
  }
  document.querySelectorAll(".mode [data-mode]").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode, true)));
  $("#swap").addEventListener("click", () => setMode(mode === "md" ? "rich" : "md", true));

  // ---- paste button --------------------------------------------------------------------
  // Reads the clipboard straight in. Browsers that refuse (or ask and get "no") fall back to
  // focusing the box so ⌘/Ctrl+V works.
  $("#paste").addEventListener("click", async () => {
    try {
      if (mode === "rich" && navigator.clipboard.read) {
        const items = await navigator.clipboard.read();
        for (const it of items) {
          if (it.types.includes("text/html")) { setRich(await (await it.getType("text/html")).text()); return say(T.pasted); }
        }
        for (const it of items) {
          if (it.types.includes("text/plain")) { setRich(Mark2rich.render(await (await it.getType("text/plain")).text(), {}).innerHTML); return say(T.pasted); }
        }
        throw new Error("empty");
      }
      const txt = await navigator.clipboard.readText();
      if (!txt.trim()) throw new Error("empty");
      mode === "md" ? setText(txt) : setRich(Mark2rich.render(txt, {}).innerHTML);
      say(T.pasted);
    } catch {
      const box = mode === "md" ? md : rich;
      box.focus();
      if (mode === "md") md.select(); else document.execCommand("selectAll");
      say(T.pasteFallback);
    }
  });

  // ---- open / drop a file -------------------------------------------------------------
  function load(f) {
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) return say(T.tooBig, true);
    f.text().then((txt) => {
      const isHtml = /\.html?$/i.test(f.name) || f.type === "text/html";
      if (mode === "md") {
        if (isHtml) { setMode("rich"); setRich(txt); } else setText(txt);
      } else {
        setRich(isHtml ? txt : Mark2rich.render(txt, {}).innerHTML);
      }
      say(T.loaded.replace("{f}", f.name));
    });
  }
  $("#open").addEventListener("click", () => file.click());
  file.addEventListener("change", () => { load(file.files[0]); file.value = ""; });
  let depth = 0;
  const hasFile = (e) => [...(e.dataTransfer?.types || [])].includes("Files");
  window.addEventListener("dragenter", (e) => { if (hasFile(e)) { depth++; drop.hidden = false; } });
  window.addEventListener("dragleave", (e) => { if (hasFile(e) && --depth <= 0) { depth = 0; drop.hidden = true; } });
  window.addEventListener("dragover", (e) => { if (hasFile(e)) e.preventDefault(); });
  window.addEventListener("drop", (e) => {
    if (!hasFile(e)) return;
    e.preventDefault();
    depth = 0; drop.hidden = true;
    load(e.dataTransfer.files[0]);
  });

  $("#sample").addEventListener("click", () => {
    mode === "md" ? setText(T.sample, true) : setRich(sampleRich(T.sample), true);
  });
  $("#clear").addEventListener("click", () => {
    if (mode === "md") { md.value = ""; store(KEY, null); store(EX.md, null); md.focus(); }
    else { rich.innerHTML = ""; store(RKEY, null); store(EX.rich, null); rich.focus(); }
    update();
  });

  // ---- copy ---------------------------------------------------------------------------
  async function put(html, text) {
    if (window.ClipboardItem && navigator.clipboard?.write) {
      try {
        const data = { "text/plain": new Blob([text], { type: "text/plain" }) };
        if (html) data["text/html"] = new Blob([html], { type: "text/html" });
        await navigator.clipboard.write([new ClipboardItem(data)]);
        return true;
      } catch { /* fall through */ }
    }
    // Fallback: a copy event we fill ourselves works in every browser.
    let ok = false;
    const on = (e) => {
      e.preventDefault();
      if (html) e.clipboardData.setData("text/html", html);
      e.clipboardData.setData("text/plain", text);
      ok = true;
    };
    document.addEventListener("copy", on, { once: true });
    document.execCommand("copy");
    document.removeEventListener("copy", on);
    return ok;
  }

  async function copyMain() {
    if (body.classList.contains("empty")) return say(T.nothing, true);
    if (mode === "md") {
      const ok = await put(`<meta charset="utf-8">${rendered.outerHTML}`, Mark2rich.toText(rendered));
      ok ? flash($("#copy"), T.copied) : say(T.failed, true);
    } else {
      const ok = await put("", mdOut.value);
      ok ? flash($("#copy"), T.copiedMd) : say(T.failed, true);
    }
  }
  async function copyText() {
    if (body.classList.contains("empty")) return say(T.nothing, true);
    const ok = await put("", Mark2rich.toText(rendered));
    ok ? flash($("#copyText"), T.copiedShort) : say(T.failed, true);
  }
  function download() {
    if (body.classList.contains("empty")) return say(T.nothing, true);
    const [data, type, name] = mode === "md"
      ? [`<!DOCTYPE html>\n<html><head><meta charset="utf-8"><title>mark2rich</title></head><body>\n${rendered.outerHTML}\n</body></html>\n`, "text/html", "mark2rich.html"]
      : [mdOut.value, "text/markdown", "mark2rich.md"];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([data], { type: type + ";charset=utf-8" }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  $("#copy").addEventListener("click", copyMain);
  $("#copyText").addEventListener("click", copyText);
  $("#download").addEventListener("click", download);
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "c") { e.preventDefault(); copyMain(); }
  });
  // The Markdown output is editable; keep its edits for copy and download.
  mdOut.addEventListener("input", () => body.classList.toggle("empty", !mdOut.value.trim()));

  function flash(btn, label) {
    const l = btn.querySelector(".label");
    btn.classList.add("done");
    l.textContent = label;
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.classList.remove("done"); l.textContent = l.dataset.label; }, 1800);
  }
  function say(msg, warn) {
    toast.textContent = msg;
    toast.classList.toggle("warn", !!warn);
    toast.hidden = false;
    clearTimeout(say._t);
    say._t = setTimeout(() => (toast.hidden = true), 2600);
  }
  document.querySelectorAll(".label").forEach((l) => (l.dataset.label = l.textContent));

  // ---- mobile tabs ----------------------------------------------------------------------
  document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => {
    body.dataset.view = b.dataset.tab;
    document.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-selected", x === b));
  }));

  // ---- theme (same toggle and key as the other lihaila.com web apps) --------------------
  $("#theme").addEventListener("click", () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store("lh-theme", root.dataset.theme);
  });
  // footer links to a direction switch here instead of reloading
  document.querySelectorAll("[data-go]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    setMode(a.dataset.go, true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));

  // ---- language menu -------------------------------------------------------------------
  const lang = $("#lang"), menu = $("#langMenu");
  // Same behavior as lihaila.com: hover opens it with a mouse, a tap opens it on touch screens.
  const pick = lang.closest(".lang-pick");
  const setOpen = (o) => { menu.hidden = !o; lang.setAttribute("aria-expanded", String(o)); };
  const hoverable = () => matchMedia("(hover: hover)").matches;
  let leave, hoverOpenedAt = 0;
  lang.addEventListener("click", (e) => {
    e.stopPropagation();
    // If hover just opened the menu, clicking the button keeps it open instead of snapping shut.
    if (!menu.hidden && Date.now() - hoverOpenedAt < 450) return;
    setOpen(menu.hidden);
  });
  pick.addEventListener("mouseenter", () => { if (!hoverable()) return; clearTimeout(leave); if (menu.hidden) hoverOpenedAt = Date.now(); setOpen(true); });
  pick.addEventListener("mouseleave", () => { if (hoverable()) leave = setTimeout(() => setOpen(false), 180); });
  document.addEventListener("click", (e) => { if (!pick.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", (e) => {
    document.cookie = `lang=${a.dataset.loc};path=/;max-age=31536000;samesite=lax`;
    if (mode === "rich") { e.preventDefault(); location.href = a.href + "#to-md"; }
  }));

  // The browser keeps one saved text for every language page. An untouched example (flagged, or
  // saved before the flags existed and equal to some language's example) shows in this page's language.
  const norm = (t) => (t || "").replace(/ :bug:/g, " 🐛").trim();
  const savedMd = localStorage.getItem(KEY);
  const mdIsExample = savedMd == null || localStorage.getItem(EX.md) === "1" || T.samples.map(norm).includes(norm(savedMd));
  md.value = mdIsExample ? T.sample : savedMd;
  store(EX.md, mdIsExample ? "1" : null);
  const savedRich = localStorage.getItem(RKEY);
  let richIsExample = savedRich == null || localStorage.getItem(EX.rich) === "1";
  if (!richIsExample) {
    const probe = document.createElement("div");
    probe.innerHTML = DOMPurify.sanitize(savedRich);
    const clean = probe.innerHTML;
    richIsExample = T.samples.some((t) => { probe.innerHTML = sampleRich(t); return probe.innerHTML === clean; });
  }
  rich.innerHTML = richIsExample ? sampleRich(T.sample) : DOMPurify.sanitize(savedRich);
  store(EX.rich, richIsExample ? "1" : null);
  setMode(mode, false);
})();
