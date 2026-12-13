// mark2rich math: LaTeX ($…$, $$…$$, \(…\), \[…\]) → paste-safe rich text.
// Editors drop MathML, KaTeX's stylesheet and SVG, so math is written with the plainest tools that
// survive a paste everywhere: Unicode symbols, italic letters, <sup>/<sub>, and linear fractions
// like (a+b)/2. The same tree also gives a plain-text form (x², a/b, √(…)) for text-only targets.
(function (global) {
  "use strict";

  // ---- symbols: [text, class] --------------------------------------------------------------
  // Classes: var (italic letter), ord, bin, rel, op (big operator), fn (upright name),
  // open, close, punct.
  const SYM = {};
  const add = (cls, map) => Object.entries(map).forEach(([k, v]) => (SYM[k] = [v, cls]));
  add("var", {
    alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ", eta: "η",
    theta: "θ", vartheta: "ϑ", iota: "ι", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π",
    varpi: "ϖ", rho: "ρ", varrho: "ϱ", sigma: "σ", varsigma: "ς", tau: "τ", upsilon: "υ", phi: "ϕ",
    varphi: "φ", chi: "χ", psi: "ψ", omega: "ω", ell: "ℓ", imath: "ı", jmath: "ȷ",
  });
  add("ord", {
    Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Xi: "Ξ", Pi: "Π", Sigma: "Σ", Upsilon: "Υ",
    Phi: "Φ", Psi: "Ψ", Omega: "Ω", infty: "∞", partial: "∂", nabla: "∇", forall: "∀", exists: "∃",
    nexists: "∄", emptyset: "∅", varnothing: "∅", neg: "¬", lnot: "¬", angle: "∠", triangle: "△",
    hbar: "ℏ", hslash: "ℏ", Re: "ℜ", Im: "ℑ", aleph: "ℵ", wp: "℘", prime: "′", ldots: "…", dots: "…",
    dotsc: "…", dotsb: "⋯", cdots: "⋯", vdots: "⋮", ddots: "⋱", degree: "°", top: "⊤", bot: "⊥",
    checkmark: "✓", dagger: "†", ddagger: "‡", S: "§", P: "¶", therefore: "∴", because: "∵",
    square: "□", Box: "□", blacksquare: "■", diamond: "⋄", sharp: "♯", flat: "♭", natural: "♮",
    backslash: "\\", vert: "|", Vert: "‖", "|": "‖", "%": "%", "$": "$", "#": "#", "&": "&", "_": "_",
    clubsuit: "♣", diamondsuit: "♢", heartsuit: "♡", spadesuit: "♠", star: "⋆", Finv: "Ⅎ",
  });
  add("bin", {
    pm: "±", mp: "∓", times: "×", div: "÷", cdot: "·", ast: "∗", circ: "∘", bullet: "•", cap: "∩",
    cup: "∪", wedge: "∧", land: "∧", vee: "∨", lor: "∨", setminus: "∖", oplus: "⊕", otimes: "⊗",
    ominus: "⊖", odot: "⊙", oslash: "⊘", sqcup: "⊔", sqcap: "⊓", uplus: "⊎", bmod: "mod", ltimes: "⋉", rtimes: "⋊",
  });
  add("rel", {
    le: "≤", leq: "≤", leqslant: "≤", ge: "≥", geq: "≥", geqslant: "≥", ne: "≠", neq: "≠", approx: "≈",
    sim: "∼", simeq: "≃", cong: "≅", equiv: "≡", propto: "∝", ll: "≪", gg: "≫", in: "∈", notin: "∉",
    ni: "∋", subset: "⊂", supset: "⊃", subseteq: "⊆", supseteq: "⊇", subsetneq: "⊊", supsetneq: "⊋",
    to: "→", rightarrow: "→", leftarrow: "←", gets: "←", Rightarrow: "⇒", Leftarrow: "⇐",
    Leftrightarrow: "⇔", leftrightarrow: "↔", iff: "⇔", implies: "⇒", impliedby: "⇐", mapsto: "↦",
    longrightarrow: "⟶", longleftarrow: "⟵", Longrightarrow: "⟹", Longleftarrow: "⟸",
    longleftrightarrow: "⟷", Longleftrightarrow: "⟺", longmapsto: "⟼", uparrow: "↑", downarrow: "↓",
    Uparrow: "⇑", Downarrow: "⇓", updownarrow: "↕", nearrow: "↗", searrow: "↘", hookrightarrow: "↪",
    rightleftharpoons: "⇌", perp: "⊥", parallel: "∥", mid: "∣", nmid: "∤", vdash: "⊢", models: "⊨",
    prec: "≺", succ: "≻", preceq: "⪯", succeq: "⪰", coloneqq: "≔", doteq: "≐", asymp: "≍", lesssim: "≲",
    gtrsim: "≳", nless: "≮", ngtr: "≯", nleq: "≰", ngeq: "≱", ncong: "≇", nsim: "≁", approxeq: "≊",
    triangleq: "≜", sqsubseteq: "⊑", sqsupseteq: "⊒", nsubseteq: "⊈", nsupseteq: "⊉", vDash: "⊨",
  });
  add("op", {
    sum: "∑", prod: "∏", coprod: "∐", int: "∫", iint: "∬", iiint: "∭", oint: "∮", bigcup: "⋃",
    bigcap: "⋂", bigoplus: "⨁", bigotimes: "⨂", bigodot: "⨀", bigvee: "⋁", bigwedge: "⋀", bigsqcup: "⨆",
    biguplus: "⨄", smallint: "∫",
  });
  add("open", { langle: "⟨", lceil: "⌈", lfloor: "⌊", lbrace: "{", "{": "{", lvert: "|", lVert: "‖", lbrack: "[" });
  add("close", { rangle: "⟩", rceil: "⌉", rfloor: "⌋", rbrace: "}", "}": "}", rvert: "|", rVert: "‖", rbrack: "]" });
  const FN = "sin cos tan cot sec csc arcsin arccos arctan arccot sinh cosh tanh coth sech csch log ln lg exp lim liminf limsup sup inf max min arg det dim gcd lcm deg hom ker Pr tr rank sgn".split(" ");
  FN.forEach((f) => (SYM[f] = [f, "fn"]));
  SYM.liminf = ["lim inf", "fn"]; SYM.limsup = ["lim sup", "fn"];
  const SPACE = { ",": " ", ":": " ", ">": " ", ";": " ", " ": " ", quad: " ", qquad: "  ", enspace: " ", thinspace: " ", "!": "", negthinspace: "" };
  const IGNORE = new Set(["displaystyle", "textstyle", "scriptstyle", "scriptscriptstyle", "limits", "nolimits", "nonumber", "notag", "middle", "relax", "centering", "small", "large", "Large", "normalsize", "allowbreak"]);
  const SIZER = new Set(["left", "right", "big", "Big", "bigg", "Bigg", "bigl", "bigr", "Bigl", "Bigr", "biggl", "biggr", "Biggl", "Biggr", "bigm", "Bigm"]);
  const ACCENT = { hat: "̂", widehat: "̂", check: "̌", tilde: "̃", widetilde: "̃", acute: "́", grave: "̀", dot: "̇", ddot: "̈", dddot: "⃛", breve: "̆", bar: "̄", vec: "⃗", mathring: "̊", overrightarrow: "⃗", overleftarrow: "⃖" };
  const FONT = {
    mathrm: "rm", textrm: "rm", text: "rm", textnormal: "rm", mbox: "rm", textup: "rm", mathsf: "rm", textsf: "rm",
    mathit: "it", textit: "it", emph: "it", mathbf: "bf", textbf: "bf", boldsymbol: "bfit", bm: "bfit",
    mathtt: "tt", texttt: "tt", mathbb: "bb", mathcal: "cal", mathscr: "cal", mathfrak: "frak",
  };
  const RAW_TEXT = new Set(["text", "textrm", "textnormal", "mbox", "textit", "textbf", "textup", "textsf", "texttt", "emph"]);
  const CHAR_CLASS = (c) =>
    /[A-Za-zα-ωϑϕϖϱϵ]/.test(c) ? "var"
      : "+−-*±∓×÷·∘∪∩∧∨⊕⊗".includes(c) ? "bin"
      : "=<>:≤≥≠≈≡∼≃≅∝∈∉⊂⊃⊆⊇→←⇒⇐⇔↔↦⊥∥".includes(c) ? "rel"
      : "([".includes(c) ? "open" : ")]".includes(c) ? "close"
      : ",;".includes(c) ? "punct" : "∑∏∫∮".includes(c) ? "op" : "ord";

  // Letterlike alphabets. Unicode keeps a few letters elsewhere (ℝ, ℒ, ℭ…).
  const ALPHA = {
    bb: [0x1d538, 0x1d552, { C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ" }, 0x1d7d8],
    cal: [0x1d49c, 0x1d4b6, { B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ", e: "ℯ", g: "ℊ", o: "ℴ" }],
    frak: [0x1d504, 0x1d51e, { C: "ℭ", H: "ℌ", I: "ℑ", R: "ℜ", Z: "ℨ" }],
  };
  function alpha(font, s) {
    const a = ALPHA[font];
    if (!a) return s;
    return [...s].map((c) => {
      if (a[2][c]) return a[2][c];
      if (c >= "A" && c <= "Z") return String.fromCodePoint(a[0] + c.charCodeAt(0) - 65);
      if (c >= "a" && c <= "z") return String.fromCodePoint(a[1] + c.charCodeAt(0) - 97);
      if (a[3] && c >= "0" && c <= "9") return String.fromCodePoint(a[3] + c.charCodeAt(0) - 48);
      return c;
    }).join("");
  }

  // ---- parser: TeX string → node tree ------------------------------------------------------
  // Nodes: {t:"sym", v, k} | {t:"text", v, font} | {t:"group", body, font?} | {t:"scr", base, sub, sup, primes}
  //        {t:"frac", num, den} | {t:"sqrt", body, index} | {t:"accent", body, mark} | {t:"over", body, line}
  //        {t:"rows", rows: [[cells]], env} | {t:"sp", v} | {t:"nl"} | {t:"amp"} | {t:"box", body}
  function parse(src) {
    let i = 0;
    const s = src;
    const ws = () => { while (i < s.length && /\s/.test(s[i])) i++; };
    const cmdName = () => {
      // at a backslash: letters, or one other character
      i++;
      if (/[A-Za-z]/.test(s[i] || "")) { const st = i; while (/[A-Za-z]/.test(s[i] || "")) i++; return s.slice(st, i); }
      return s[i++] || "";
    };
    const rawGroup = () => {
      ws();
      if (s[i] !== "{") return "";
      let d = 0, st = ++i;
      for (; i < s.length; i++) {
        if (s[i] === "\\") { i++; continue; }
        if (s[i] === "{") d++;
        else if (s[i] === "}") { if (!d--) break; }
      }
      return s.slice(st, i++);
    };
    const optArg = () => {
      ws();
      if (s[i] !== "[") return null;
      i++;
      const body = list("]");
      return body;
    };
    const arg = () => {
      ws();
      if (s[i] === "{") { i++; return list("}"); }
      const a = atom(true);
      return a ? [a] : [];
    };
    const delim = () => {
      ws();
      if (s[i] === "\\") {
        const n = cmdName();
        if (SYM[n]) return SYM[n][0];
        return n === "." ? "" : n;
      }
      const c = s[i++] || "";
      return c === "." ? "" : c;
    };

    function list(stop) {
      const out = [];
      for (;;) {
        ws();
        if (i >= s.length) return out;
        if (stop && s[i] === stop) { i++; return out; }
        if (stop === "\\end" && s.startsWith("\\end", i)) { i += 4; rawGroup(); return out; }
        if (stop === "\\right" && s.startsWith("\\right", i) && !/[A-Za-z]/.test(s[i + 6] || "")) return out;
        if (s[i] === "}" && stop !== "}") { i++; continue; } // stray brace
        const a = atom(false);
        if (!a) continue;
        out.push(scripts(a));
      }
    }

    function scripts(base) {
      let node = null;
      for (;;) {
        ws();
        const c = s[i];
        if (c !== "^" && c !== "_" && c !== "'") return node || base;
        node = node || { t: "scr", base, sub: null, sup: null, primes: 0 };
        if (c === "'") { i++; node.primes++; continue; }
        i++;
        const a = arg();
        if (c === "^") node.sup = node.sup ? node.sup.concat(a) : a;
        else node.sub = node.sub ? node.sub.concat(a) : a;
      }
    }

    function atom(single) {
      const c = s[i];
      if (c === "{") { i++; return { t: "group", body: list("}") }; }
      if (c === "\\") return command(cmdName());
      if (c === "&") { i++; return { t: "amp" }; }
      if (c === "~") { i++; return { t: "sp", v: " " }; }
      if (c === "^" || c === "_" || c === "'") { // script with no base
        return { t: "sym", v: "", k: "ord" };
      }
      if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(s[i + 1] || ""))) {
        if (single) { i++; return { t: "sym", v: c, k: "ord" }; }
        const st = i;
        while (/[0-9]/.test(s[i] || "") || (s[i] === "." && /[0-9]/.test(s[i + 1] || ""))) i++;
        return { t: "sym", v: s.slice(st, i), k: "ord" };
      }
      const ch = String.fromCodePoint(s.codePointAt(i));
      i += ch.length;
      const v = ch === "-" ? "−" : ch === "*" ? "∗" : ch;
      return { t: "sym", v, k: CHAR_CLASS(ch) };
    }

    function command(n) {
      if (n === "\\" || n === "newline" || n === "cr") { optArg(); return { t: "nl" }; }
      if (SPACE[n] != null) return { t: "sp", v: SPACE[n] };
      if (IGNORE.has(n)) return null;
      if (SIZER.has(n)) {
        const d = delim();
        if (!d) return null;
        return { t: "sym", v: d, k: n === "left" || /l$/.test(n) ? "open" : n === "right" || /r$/.test(n) ? "close" : "ord" };
      }
      if (n === "frac" || n === "dfrac" || n === "tfrac" || n === "cfrac") return { t: "frac", num: arg(), den: arg() };
      if (n === "binom" || n === "dbinom" || n === "tbinom" || n === "choose") return { t: "binom", n: arg(), k: arg() };
      if (n === "sqrt") { const index = optArg(); return { t: "sqrt", index, body: arg() }; }
      if (n === "operatorname" || n === "operatorname*" || n === "mathop") {
        if (s[i] === "*") i++;
        return { t: "sym", v: rawGroup().replace(/\\,|\\/g, ""), k: "fn" };
      }
      if (RAW_TEXT.has(n)) return { t: "text", v: rawGroup().replace(/\\([{}$%&_#])/g, "$1").replace(/\\ /g, " ").replace(/~/g, " "), font: FONT[n] };
      if (FONT[n]) return { t: "group", body: arg(), font: FONT[n] };
      if (ACCENT[n]) return { t: "accent", mark: ACCENT[n], body: arg() };
      if (n === "overline" || n === "underline" || n === "overbrace" || n === "underbrace") return { t: "over", line: n, body: arg() };
      if (n === "boxed" || n === "fbox") return { t: "box", body: arg() };
      if (n === "overset" || n === "stackrel") { const top = arg(); return { t: "scr", base: { t: "group", body: arg() }, sup: top, sub: null, primes: 0 }; }
      if (n === "underset") { const bot = arg(); return { t: "scr", base: { t: "group", body: arg() }, sub: bot, sup: null, primes: 0 }; }
      if (n === "color") { rawGroup(); return null; }
      if (n === "textcolor" || n === "colorbox") { rawGroup(); return { t: "group", body: arg() }; }
      if (n === "label" || n === "phantom" || n === "hphantom" || n === "vphantom") { rawGroup(); return null; }
      if (n === "hspace" || n === "kern" || n === "hskip" || n === "mkern" || n === "mskip") { rawGroup(); return { t: "sp", v: " " }; }
      if (n === "tag") return { t: "text", v: "  (" + rawGroup() + ")", font: "rm" };
      if (n === "pmod") return { t: "group", body: [{ t: "sp", v: " " }, { t: "sym", v: "(mod", k: "fn" }, ...arg(), { t: "sym", v: ")", k: "close" }] };
      if (n === "mod") return { t: "sym", v: "mod", k: "bin" };
      if (n === "not") {
        ws();
        const a = atom(true);
        if (a && a.t === "sym") return Object.assign(a, { v: a.v === "=" ? "≠" : a.v === "∈" ? "∉" : a.v + "̸" });
        return a;
      }
      if (n === "begin") return env(rawGroup());
      if (SYM[n]) return { t: "sym", v: SYM[n][0], k: SYM[n][1] };
      return { t: "text", v: "\\" + n, font: "rm" }; // unknown: show as typed
    }

    function env(name) {
      const e = name.replace(/\*$/, "");
      if (e === "array" || e === "alignat" || e === "subarray") rawGroup(); // column spec
      const body = list("\\end");
      const rows = [[[]]];
      for (const n of body) {
        if (n.t === "nl") rows.push([[]]);
        else if (n.t === "amp") rows[rows.length - 1].push([]);
        else { const r = rows[rows.length - 1]; r[r.length - 1].push(n); }
      }
      while (rows.length > 1 && rows[rows.length - 1].every((c) => !c.length)) rows.pop();
      return { t: "rows", env: e, rows };
    }

    return list(null);
  }

  // ---- output ------------------------------------------------------------------------------
  const SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", "+": "⁺", "−": "⁻", "=": "⁼", "(": "⁽", ")": "⁾", a: "ᵃ", b: "ᵇ", c: "ᶜ", d: "ᵈ", e: "ᵉ", f: "ᶠ", g: "ᵍ", h: "ʰ", i: "ⁱ", j: "ʲ", k: "ᵏ", l: "ˡ", m: "ᵐ", n: "ⁿ", o: "ᵒ", p: "ᵖ", r: "ʳ", s: "ˢ", t: "ᵗ", u: "ᵘ", v: "ᵛ", w: "ʷ", x: "ˣ", y: "ʸ", z: "ᶻ", T: "ᵀ", "∗": "*", "′": "′" };
  const SUB = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉", "+": "₊", "−": "₋", "=": "₌", "(": "₍", ")": "₎", a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ" };
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const SCRIPT_CSS = "font-size:75%;line-height:0;";

  // A single atom reads unambiguously next to "/" or "√": x, 12, α, x², f(x)-free.
  function simple(nodes) {
    if (nodes.length !== 1) return false;
    const n = nodes[0];
    if (n.t === "sym") return n.k === "var" || (n.k === "ord" && n.v.length > 0);
    if (n.t === "group") return simple(n.body);
    if (n.t === "text") return !/\s/.test(n.v.trim());
    if (n.t === "scr") return simple([n.base]);
    if (n.t === "sqrt" || n.t === "accent") return true;
    return false;
  }
  // Already wrapped in one pair of brackets, e.g. \left( … \right)?
  function bracketed(nodes) {
    if (nodes.length < 2) return false;
    const a = nodes[0], b = nodes[nodes.length - 1];
    if (!(a.t === "sym" && a.k === "open" && b.t === "sym" && b.k === "close")) return false;
    let d = 0;
    for (let j = 0; j < nodes.length; j++) {
      const n = nodes[j];
      if (n.t === "sym" && n.k === "open") d++;
      if (n.t === "sym" && n.k === "close") d--;
      if (d === 0 && j < nodes.length - 1) return false;
    }
    return true;
  }

  // ctx: { html, tight (inside a script: no spacing), font, display }
  function emit(nodes, ctx) {
    let out = "", prev = "none";
    const H = ctx.html;
    nodes.forEach((n, idx) => {
      const next = nodes[idx + 1];
      const [str, kind] = one(n, ctx);
      if (kind === "skip") return;
      let piece = str;
      if (kind === "rel") piece = ctx.tight || prev === "none" ? str : " " + str + " ";
      else if (kind === "bin") {
        const unary = prev === "none" || prev === "open" || prev === "bin" || prev === "rel" || prev === "punct" || prev === "fnop";
        piece = ctx.tight || unary ? str : " " + str + " ";
      } else if (kind === "punct") piece = ctx.tight ? str : str + " ";
      else if ((kind === "fn" || kind === "op") && next) {
        const nk = next.t === "sym" ? next.k : next.t === "scr" && next.base.t === "sym" ? next.base.k : "x";
        if (!["open", "close", "punct", "rel", "bin"].includes(nk) && next.t !== "sp" && next.t !== "nl") piece += " ";
      }
      out += piece;
      prev = kind === "fn" || kind === "op" ? "fnop" : kind === "sp" ? prev : kind;
    });
    out = out.replace(/ {2,}/g, " ");
    return H ? out.replace(/<\/i><i>/g, "").replace(/<\/b><b>/g, "") : out;
  }

  function letter(v, ctx, kind) {
    const H = ctx.html, f = ctx.font;
    if (f === "bb" || f === "cal" || f === "frak") return H ? esc(alpha(f, v)) : alpha(f, v);
    if (!H) return v;
    const italic = f === "it" || f === "bfit" || (!f && kind === "var");
    const bold = f === "bf" || f === "bfit";
    let h = esc(v);
    if (f === "tt") h = `<code>${h}</code>`;
    if (italic) h = `<i>${h}</i>`;
    if (bold) h = `<b>${h}</b>`;
    return h;
  }

  function wrapIfNeeded(nodes, ctx) {
    const s = emit(nodes, ctx);
    return simple(nodes) || bracketed(nodes) ? s : "(" + s + ")";
  }

  function script(nodes, ctx, up) {
    const tctx = Object.assign({}, ctx, { tight: true });
    if (ctx.html) return `<${up ? "sup" : "sub"} style="${SCRIPT_CSS}">${emit(nodes, tctx)}</${up ? "sup" : "sub"}>`;
    const plain = emit(nodes, Object.assign({}, tctx, { html: false }));
    const map = up ? SUP : SUB;
    if ([...plain].every((c) => map[c])) return [...plain].map((c) => map[c]).join("");
    return (up ? "^" : "_") + (simple(nodes) || bracketed(nodes) ? plain : "(" + plain + ")");
  }

  function one(n, ctx) {
    const H = ctx.html;
    switch (n.t) {
      case "sym": {
        if (n.k === "var" || (n.k === "ord" && /^[A-Za-z]$/.test(n.v))) return [letter(n.v, ctx, n.k), "var"];
        if (n.k === "ord" && ctx.font && /^[0-9]+$/.test(n.v)) return [letter(n.v, ctx, "ord"), "ord"];
        return [H ? esc(n.v) : n.v, n.k];
      }
      case "text": {
        const c = Object.assign({}, ctx, { font: n.font === "rm" ? (ctx.font === "bf" ? "bf" : "") : n.font });
        if (!H) return [n.v, "ord"];
        let h = esc(n.v);
        if (c.font === "it" || c.font === "bfit") h = `<i>${h}</i>`;
        if (c.font === "bf" || c.font === "bfit") h = `<b>${h}</b>`;
        if (c.font === "tt") h = `<code>${h}</code>`;
        return [h, "ord"];
      }
      case "group": {
        const c = n.font ? Object.assign({}, ctx, { font: n.font === "rm" ? "rm" : n.font }) : ctx;
        // a bare {…} is invisible; it keeps the class of a lone member (so {=} still spaces)
        const k = n.body.length === 1 && n.body[0].t === "sym" && !n.font ? n.body[0].k : "ord";
        if (n.font === "rm" && n.body.every((x) => x.t === "sym" && (x.k === "var" || x.k === "ord")))
          return [n.body.map((x) => (H ? esc(x.v) : x.v)).join(""), k];
        return [emit(n.body, c), k];
      }
      case "scr": {
        // ^\circ is a degree sign
        if (n.sup && n.sup.length === 1 && n.sup[0].t === "sym" && n.sup[0].v === "∘" && !n.sub) {
          const [b, k] = one(n.base, ctx);
          return [b + "°", k];
        }
        const [b, k] = one(n.base, ctx);
        let s = b + "′".repeat(n.primes);
        if (n.sub && n.sub.length) s += script(n.sub, ctx, false);
        if (n.sup && n.sup.length) s += script(n.sup, ctx, true);
        return [s, k === "op" || k === "fn" ? k : k === "close" ? "close" : "ord"];
      }
      case "frac": {
        const num = wrapIfNeeded(n.num, ctx), den = wrapIfNeeded(n.den, ctx);
        return [num + "/" + den, "ord"];
      }
      case "binom":
        return ["C(" + emit(n.n, ctx) + ", " + emit(n.k, ctx) + ")", "ord"];
      case "sqrt": {
        const idx = n.index && n.index.length ? emit(n.index, Object.assign({}, ctx, { html: false })) : "";
        const root = idx === "3" ? "∛" : idx === "4" ? "∜" : idx ? (H ? `<sup style="${SCRIPT_CSS}">${esc(idx)}</sup>√` : script(n.index, ctx, true) + "√") : "√";
        return [root + wrapIfNeeded(n.body, ctx), "ord"];
      }
      case "accent": {
        const body = emit(n.body, ctx);
        if (simple(n.body)) return [body + n.mark, "ord"];
        if (H && n.mark === "̄") return [`<span style="text-decoration:overline;">${body}</span>`, "ord"];
        return ["(" + body + ")" + n.mark, "ord"];
      }
      case "over": {
        const body = emit(n.body, ctx);
        if (!H || /brace/.test(n.line)) return [body, "ord"];
        return [n.line === "underline" ? `<u>${body}</u>` : `<span style="text-decoration:overline;">${body}</span>`, "ord"];
      }
      case "box": {
        const body = emit(n.body, ctx);
        return [H ? `<span style="border:1px solid currentColor;padding:0 4px;">${body}</span>` : "[" + body + "]", "ord"];
      }
      case "rows": return [rows(n, ctx), "ord"];
      case "sp": return [n.v, "sp"];
      case "nl": return [ctx.display ? (H ? "<br>" : "\n") : ctx.tight ? "" : "; ", "sp"];
      case "amp": return ["", "skip"];
    }
    return ["", "skip"];
  }

  function rows(n, ctx) {
    const br = ctx.display && !ctx.tight ? (ctx.html ? "<br>" : "\n") : "; ";
    const cell = (c) => emit(c, ctx).trim();
    const lines = n.rows.map((r) => r.map(cell));
    const MATRIX = { matrix: ["", ""], smallmatrix: ["", ""], array: ["", ""], pmatrix: ["(", ")"], bmatrix: ["[", "]"], Bmatrix: ["{", "}"], vmatrix: ["|", "|"], Vmatrix: ["‖", "‖"] };
    if (MATRIX[n.env]) {
      const [l, r] = MATRIX[n.env];
      return l + lines.map((r) => r.join(", ")).join("; ") + r;
    }
    if (n.env === "cases" || n.env === "dcases" || n.env === "rcases") {
      return "{ " + lines.map((r) => r.filter(Boolean).map((c, j, a) => (j < a.length - 1 ? c.replace(/,\s*$/, "") : c)).join(", ")).join(br === "; " ? "; " : br + "  ") ;
    }
    // aligned, align, gather, split, equation…: & only aligns, so drop it
    return lines.map((r) => r.join("")).join(br);
  }

  // A sturdy serif, a little larger than the text: Times at the text's size reads small and thin
  // next to a sans font. Display formulas are larger again, like LaTeX's.
  const FONT_STACK = "Cambria, 'STIX Two Text', 'Noto Serif', Georgia, 'Times New Roman', serif";

  function html(tex, display) {
    let body;
    try { body = emit(parse(tex), { html: true, display }).trim(); } catch { body = esc(tex); }
    return `<span data-tex="${esc(tex)}"${display ? ' data-display="1"' : ""} style="font-family:${FONT_STACK};font-size:${display ? "1.3em" : "1.12em"};">${body}</span>`;
  }
  function text(tex, display) {
    try { return emit(parse(tex), { html: false, display }).trim(); } catch { return tex; }
  }

  // ---- finding math in Markdown --------------------------------------------------------------
  // Returns the Markdown with each formula swapped for a private-use token marked leaves alone,
  // plus the list of formulas. Code spans and fences are skipped. A $ only opens inline math when
  // followed by a non-space, and only closes after a non-space and not before a digit, so prices
  // ("$5 and $10") stay text.
  const OPEN = "\uE000", CLOSE = "\uE001";
  function extract(md) {
    const found = [];
    const token = (tex, display) => { found.push({ tex: tex.trim(), display }); return OPEN + (found.length - 1) + CLOSE; };
    const scanTo = (s, from, end) => {
      for (let j = from; j < s.length; j++) {
        if (s.startsWith(end, j)) return j;
        if (s[j] === "\\") j++;
      }
      return -1;
    };
    const part = (s) => {
      let out = "", i = 0;
      while (i < s.length) {
        const c = s[i];
        if (c === "\\" && (s[i + 1] === "[" || s[i + 1] === "(")) {
          const end = scanTo(s, i + 2, s[i + 1] === "[" ? "\\]" : "\\)");
          if (end > i + 2) { out += token(s.slice(i + 2, end), s[i + 1] === "["); i = end + 2; continue; }
        }
        if (c === "\\") { out += s.slice(i, i + 2); i += 2; continue; }
        if (c === "$" && s[i + 1] === "$") {
          const end = scanTo(s, i + 2, "$$");
          if (end > i + 2 && s.slice(i + 2, end).trim()) { out += token(s.slice(i + 2, end), true); i = end + 2; continue; }
          out += "$$"; i += 2; continue;
        }
        if (c === "$" && s[i + 1] && !/\s/.test(s[i + 1])) {
          let j = i + 1, end = -1;
          for (; j < s.length; j++) {
            if (s[j] === "\\") { j++; continue; }
            if (s[j] === "\n" && /^\n[ \t]*\n/.test(s.slice(j))) break; // no math across a blank line
            if (s[j] === "$") {
              if (!/\s/.test(s[j - 1]) && !/[0-9]/.test(s[j + 1] || "")) { end = j; break; }
            }
          }
          if (end > i + 1) { out += token(s.slice(i + 1, end), false); i = end + 1; continue; }
        }
        out += c; i++;
      }
      return out;
    };
    const src = (md || "").split(/(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]*`)/g)
      .map((p, k) => (k % 2 ? p : part(p))).join("");
    return { src, found };
  }

  // Put the formulas back into the rendered DOM. A display formula that shares a paragraph with
  // text gets a centered paragraph of its own.
  const TOKEN = new RegExp(OPEN + "(\\d+)" + CLOSE, "g");
  function inject(root, found) {
    if (!found.length) return;
    const doc = root.ownerDocument;
    const walker = doc.createTreeWalker(root, 4 /* text */);
    const hits = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) if (n.nodeValue.includes(OPEN)) hits.push(n);
    const displays = [];
    for (const t of hits) {
      const inCode = t.parentElement && t.parentElement.closest("code, pre");
      const frag = doc.createDocumentFragment();
      let last = 0;
      t.nodeValue.replace(TOKEN, (m, k, at) => {
        if (at > last) frag.appendChild(doc.createTextNode(t.nodeValue.slice(last, at)));
        const f = found[+k];
        if (!f) frag.appendChild(doc.createTextNode(m));
        else if (inCode) frag.appendChild(doc.createTextNode(f.display ? `$$${f.tex}$$` : `$${f.tex}$`));
        else {
          const box = doc.createElement("span");
          box.innerHTML = global.DOMPurify.sanitize(html(f.tex, f.display));
          const el = box.firstChild;
          frag.appendChild(el);
          if (f.display) displays.push(el);
        }
        last = at + m.length;
      });
      if (last < t.nodeValue.length) frag.appendChild(doc.createTextNode(t.nodeValue.slice(last)));
      t.replaceWith(frag);
    }
    // tokens that ended up in attributes (alt, title): the TeX as typed
    root.querySelectorAll("*").forEach((el) => {
      for (const a of [...el.attributes]) if (a.value.includes(OPEN))
        el.setAttribute(a.name, a.value.replace(TOKEN, (m, k) => (found[+k] ? `$${found[+k].tex}$` : m)));
    });
    const blank = (n) => (n.nodeType === 3 && !n.nodeValue.trim()) || (n.nodeType === 1 && n.tagName === "BR");
    for (const el of displays) {
      const p = el.parentElement;
      const style = "margin:0 0 12px;line-height:1.65;text-align:center;";
      if (!p) continue;
      if (p.tagName !== "P") { // e.g. a tight list item: start the formula on its own line
        const prev = el.previousSibling;
        if (prev && prev.nodeType === 3) prev.nodeValue = prev.nodeValue.replace(/\s+$/, "");
        if (prev && prev.textContent.trim()) el.before(doc.createElement("br"));
        continue;
      }
      const before = p.cloneNode(false), after = p.cloneNode(false), mid = p.cloneNode(false);
      while (p.firstChild !== el) before.appendChild(p.firstChild);
      while (el.nextSibling) after.appendChild(el.nextSibling);
      mid.appendChild(el);
      mid.setAttribute("style", style);
      for (const q of [before, after]) {
        while (q.firstChild && blank(q.firstChild)) q.firstChild.remove();
        while (q.lastChild && blank(q.lastChild)) q.lastChild.remove();
        if (q.firstChild && q.firstChild.nodeType === 3) q.firstChild.nodeValue = q.firstChild.nodeValue.replace(/^\s+/, "");
        if (q.lastChild && q.lastChild.nodeType === 3) q.lastChild.nodeValue = q.lastChild.nodeValue.replace(/\s+$/, "");
      }
      p.replaceWith(...[before, mid, after].filter((q) => q === mid || q.childNodes.length));
    }
  }

  global.Mark2richMath = { extract, inject, html, text, parse };
})(window);
