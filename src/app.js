// mark2rich UI: editor ⇄ live preview, file open/drop, copy as rich text.
(function () {
  "use strict";
  const T = window.M2R_I18N; // strings for this page's language, injected by build.py
  const $ = (s) => document.querySelector(s);
  const md = $("#md"), out = $("#out"), drop = $("#drop"), file = $("#file"), toast = $("#toast");
  const KEY = "m2r.md", OPT = "m2r.opts";

  const opts = Object.assign({ font: "keep", divider: "line" }, safeJSON(localStorage.getItem(OPT)));
  document.querySelectorAll("[data-opt]").forEach((g) => {
    const name = g.dataset.opt;
    g.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.v === opts[name]);
      b.addEventListener("click", () => {
        opts[name] = b.dataset.v;
        g.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        localStorage.setItem(OPT, JSON.stringify(opts));
        update();
      });
    });
  });

  function safeJSON(s) { try { return JSON.parse(s) || {}; } catch { return {}; } }

  let rendered = null;
  function update() {
    rendered = Mark2rich.render(md.value, opts);
    out.replaceChildren(rendered.cloneNode(true));
    const words = (md.value.match(/[\p{L}\p{N}]+/gu) || []).length;
    const cjk = (md.value.match(/[぀-ヿ㐀-鿿가-힯]/g) || []).length;
    $("#count").textContent = T.count.replace("{n}", (cjk ? cjk + words - (md.value.match(/[぀-ヿ㐀-鿿가-힯]+/g) || []).length : words).toLocaleString());
    document.body.classList.toggle("empty", !md.value.trim());
  }

  let timer;
  md.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { update(); localStorage.setItem(KEY, md.value); }, 80);
  });
  // Tab indents inside the editor instead of leaving it.
  md.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    document.execCommand("insertText", false, "  ");
  });

  // ---- open / drop a file -------------------------------------------------------------
  function load(f) {
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) return say(T.tooBig, true);
    f.text().then((txt) => {
      setText(txt);
      say(T.loaded.replace("{f}", f.name));
    });
  }
  $("#open").addEventListener("click", () => file.click());
  file.addEventListener("change", () => { load(file.files[0]); file.value = ""; });
  let depth = 0;
  window.addEventListener("dragenter", (e) => { if (hasFile(e)) { depth++; drop.hidden = false; } });
  window.addEventListener("dragleave", () => { if (--depth <= 0) { depth = 0; drop.hidden = true; } });
  window.addEventListener("dragover", (e) => { if (hasFile(e)) e.preventDefault(); });
  window.addEventListener("drop", (e) => {
    if (!hasFile(e)) return;
    e.preventDefault();
    depth = 0; drop.hidden = true;
    load(e.dataTransfer.files[0]);
  });
  const hasFile = (e) => [...(e.dataTransfer?.types || [])].includes("Files");

  // Paste button: read the clipboard straight into the editor. Browsers that refuse (or ask and
  // get "no") fall back to focusing the box so ⌘/Ctrl+V works.
  $("#paste").addEventListener("click", async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (!txt.trim()) throw new Error("empty");
      setText(txt);
      say(T.pasted);
    } catch {
      md.focus();
      md.select();
      say(T.pasteFallback);
    }
  });
  function setText(txt) {
    md.value = txt;
    md.focus();
    md.setSelectionRange(0, 0);
    md.scrollTop = 0;
    localStorage.setItem(KEY, txt);
    update();
  }

  $("#sample").addEventListener("click", () => { md.value = T.sample; localStorage.setItem(KEY, md.value); update(); });
  $("#clear").addEventListener("click", () => { md.value = ""; localStorage.removeItem(KEY); update(); md.focus(); });

  // ---- copy ---------------------------------------------------------------------------
  async function put(html, text) {
    if (window.ClipboardItem && navigator.clipboard?.write) {
      try {
        await navigator.clipboard.write([new ClipboardItem({
          "text/html": new Blob([html], { type: "text/html" }),
          "text/plain": new Blob([text], { type: "text/plain" }),
        })]);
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

  async function copyRich() {
    if (!md.value.trim()) return say(T.nothing, true);
    const html = `<meta charset="utf-8">${rendered.outerHTML}`;
    const ok = await put(html, Mark2rich.toText(rendered));
    ok ? flash($("#copy"), T.copied) : say(T.failed, true);
  }
  async function copyText() {
    if (!md.value.trim()) return say(T.nothing, true);
    const ok = await put("", Mark2rich.toText(rendered));
    ok ? flash($("#copyText"), T.copiedShort) : say(T.failed, true);
  }
  function download() {
    if (!md.value.trim()) return say(T.nothing, true);
    const doc = `<!DOCTYPE html>\n<html><head><meta charset="utf-8"><title>mark2rich</title></head><body>\n${rendered.outerHTML}\n</body></html>\n`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
    a.download = "mark2rich.html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  $("#copy").addEventListener("click", copyRich);
  $("#copyText").addEventListener("click", copyText);
  $("#download").addEventListener("click", download);
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "c") { e.preventDefault(); copyRich(); }
  });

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
    document.body.dataset.view = b.dataset.tab;
    document.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-selected", x === b));
  }));

  // ---- language menu -------------------------------------------------------------------
  const lang = $("#lang"), menu = $("#langMenu");
  lang.addEventListener("click", (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; lang.setAttribute("aria-expanded", !menu.hidden); });
  document.addEventListener("click", () => { menu.hidden = true; lang.setAttribute("aria-expanded", "false"); });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    document.cookie = `lang=${a.dataset.loc};path=/;max-age=31536000;samesite=lax`;
  }));

  md.value = localStorage.getItem(KEY) ?? T.sample;
  update();
})();
