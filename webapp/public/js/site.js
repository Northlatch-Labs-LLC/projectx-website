/* Northlatch Labs — Architectural Monograph interaction engine.
   No dependencies; progressive enhancement; strict-CSP clean. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var EMAIL = "hello@projectxprotocol.dev";

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ------------------------------------------------------------------ */
  /* Toast feedback & clipboard helpers                                  */
  /* ------------------------------------------------------------------ */
  var toastEl = $("#toast");
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }

  function copyText(text, okMsg) {
    var done = function () { if (okMsg) toast(okMsg); };
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { done(); return true; }, function () { return false; });
    }
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      ta.remove();
      if (ok) done();
      return Promise.resolve(ok);
    } catch (e) {
      return Promise.resolve(false);
    }
  }

  function copyButtons(scope) {
    $$("[data-copy]", scope).forEach(function (b) {
      if (b.__copy) return;
      b.__copy = true;
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-copy") || "";
        var label = b.querySelector("[data-copy-label]");
        copyText(v, "Copied to clipboard").then(function (ok) {
          if (label) label.textContent = ok ? "copied" : "select it";
          if (ok) b.setAttribute("data-done", "");
          setTimeout(function () {
            if (label) label.textContent = "copy";
            b.removeAttribute("data-done");
          }, 1600);
        });
      });
    });
  }
  window.XLcopy = copyButtons;

  /* ------------------------------------------------------------------ */
  /* Kinetic split words & scrambling kickers                             */
  /* ------------------------------------------------------------------ */
  function splitWords(el) {
    if (el.__splitDone) return;
    el.__splitDone = true;
    var idx = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            var w = document.createElement("span");
            w.className = "w";
            var wi = document.createElement("span");
            wi.className = "wi";
            wi.textContent = part;
            wi.style.setProperty("--wi", idx++);
            w.appendChild(wi);
            frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    })(el);
    el.classList.add("split");
  }

  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#·";
  function scramble(el) {
    if (el.__scrambled || reduce) return;
    el.__scrambled = true;
    var finalText = el.textContent || "";
    if (!finalText.trim()) return;
    el.setAttribute("aria-label", finalText);
    var len = finalText.length;
    var start = performance.now();
    var dur = 850;
    (function frame(now) {
      var p = clamp((now - start) / dur, 0, 1);
      var shown = Math.floor(p * len);
      var out = "";
      for (var i = 0; i < len; i++) {
        var ch = finalText[i];
        out += (i < shown || ch === " ") ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (p < 1) requestAnimationFrame(frame); else el.textContent = finalText;
    })(start);
  }

  function revealEngine() {
    $$("[data-split]").forEach(splitWords);
    var items = $$("[data-reveal], [data-split], [data-scramble]");
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    items.forEach(function (i) {
      var p = i.parentElement, n = 0;
      if (p) {
        $$(":scope > [data-reveal]", p).forEach(function (s, k) { if (s === i) n = k; });
        i.style.setProperty("--i", Math.min(n, 5));
      }
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.classList.add("is-in");
        if (el.hasAttribute("data-scramble")) scramble(el);
        $$("[data-scramble]", el).forEach(scramble);
        $$("[data-split]", el).forEach(function (s) { s.classList.add("is-in"); });
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -4% 0px", threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* Hero WebGL living topographic contour field                         */
  /* ------------------------------------------------------------------ */
  function hexToRgb(c) {
    c = (c || "").trim().replace("#", "");
    if (c.length === 3) c = c.split("").map(function (x) { return x + x; }).join("");
    var n = parseInt(c, 16);
    if (!isFinite(n)) return [1, 1, 1];
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function initShader() {
    var canvas = $("#hero-canvas");
    var hero = canvas ? canvas.closest(".hero, .page-hero") : null;
    if (!canvas || !hero) return null;
    var gl = null;
    try {
      gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "low-power" });
    } catch (e) { gl = null; }
    if (!gl) { hero.classList.add("no-gl"); return null; }

    var deriv = gl.getExtension("OES_standard_derivatives");
    var vsrc = "attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}";
    var fsrc = (deriv ? "#extension GL_OES_standard_derivatives : enable\n#define HAS_D 1\n" : "") + [
      "precision highp float;",
      "uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 cL;uniform vec3 cA;uniform float k;",
      "vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.0+2.0*fract(sin(p)*43758.5453);}",
      "float n2(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.0-2.0*f);",
      "return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1.0,0.0)),f-vec2(1.0,0.0)),u.x),",
      "mix(dot(h2(i+vec2(0.0,1.0)),f-vec2(0.0,1.0)),dot(h2(i+vec2(1.0,1.0)),f-vec2(1.0,1.0)),u.x),u.y);}",
      "float fbm(vec2 p){float v=0.0;float a=0.5;mat2 R=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*n2(p);p=R*p;a*=0.5;}return v;}",
      "void main(){",
      "vec2 uv=gl_FragCoord.xy/r.y;",
      "vec2 mm=m/r.y;",
      "float d=distance(uv,mm);",
      "float tt=t*0.03;",
      "float hgt=fbm(uv*1.15+vec2(tt,-tt*0.6))+0.45*fbm(uv*2.4-vec2(tt*0.4,tt*0.2));",
      "hgt+=0.24*exp(-d*d*7.0);",
      "float L=hgt*16.0;",
      "float f=fract(L);",
      "float e=min(f,1.0-f);",
      "#ifdef HAS_D",
      "float w=fwidth(L)*1.25;",
      "#else",
      "float w=0.045;",
      "#endif",
      "float line=1.0-smoothstep(0.0,w,e);",
      "float idx=floor(L+0.5);",
      "float major=1.0-step(0.5,abs(mod(idx,5.0)));",
      "float glow=exp(-d*d*4.0);",
      "vec2 q=gl_FragCoord.xy/r;",
      "float fade=smoothstep(0.0,0.45,q.y)*(0.35+0.65*smoothstep(0.05,0.75,q.x));",
      "vec3 col=mix(cL,cA,clamp(major*0.9+glow*0.7,0.0,1.0));",
      "float a=line*(0.08+major*0.2+glow*0.42)*fade*k;",
      "gl_FragColor=vec4(col*a,a);",
      "}"
    ].join("\n");

    function compile(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var vs = compile(gl.VERTEX_SHADER, vsrc);
    var fs = compile(gl.FRAGMENT_SHADER, fsrc);
    if (!vs || !fs) { hero.classList.add("no-gl"); return null; }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { hero.classList.add("no-gl"); return null; }
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var u = {
      r: gl.getUniformLocation(prog, "r"),
      t: gl.getUniformLocation(prog, "t"),
      m: gl.getUniformLocation(prog, "m"),
      cL: gl.getUniformLocation(prog, "cL"),
      cA: gl.getUniformLocation(prog, "cA"),
      k: gl.getUniformLocation(prog, "k")
    };

    var dpr = 1, W = 1, H = 1;
    var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    var time = 12, last = 0, running = false, inView = true, raf = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1 : 1.5);
      W = Math.max(1, Math.round(canvas.clientWidth * dpr));
      H = Math.max(1, Math.round(canvas.clientHeight * dpr));
      canvas.width = W;
      canvas.height = H;
      gl.viewport(0, 0, W, H);
      gl.uniform2f(u.r, W, H);
      if (!mouse.x) { mouse.x = mouse.tx = W * 0.72; mouse.y = mouse.ty = H * 0.58; }
      if (!running) draw();
    }

    function colors() {
      var cs = getComputedStyle(root);
      var line = hexToRgb(cs.getPropertyValue("--text"));
      var acc = hexToRgb(cs.getPropertyValue("--accent"));
      gl.uniform3f(u.cL, line[0], line[1], line[2]);
      gl.uniform3f(u.cA, acc[0], acc[1], acc[2]);
      gl.uniform1f(u.k, root.getAttribute("data-theme") === "light" ? 1.35 : 1.0);
      if (!running) draw();
    }

    function draw() {
      mouse.x = lerp(mouse.x, mouse.tx, 0.06);
      mouse.y = lerp(mouse.y, mouse.ty, 0.06);
      gl.uniform1f(u.t, time);
      gl.uniform2f(u.m, mouse.x, mouse.y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function loop(now) {
      if (!running) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      time += dt;
      draw();
      raf = requestAnimationFrame(loop);
    }

    function setRunning(on) {
      if (reduce) on = false;
      if (on === running) return;
      running = on;
      if (on) { last = 0; raf = requestAnimationFrame(loop); } else { cancelAnimationFrame(raf); }
    }

    window.addEventListener("pointermove", function (e) {
      if (!inView) return;
      var rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) * dpr;
      mouse.ty = (rect.height - (e.clientY - rect.top)) * dpr;
    }, { passive: true });
    window.addEventListener("resize", resize, { passive: true });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        setRunning(inView && !document.hidden);
      }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () { setRunning(inView && !document.hidden); });

    resize();
    colors();
    draw();
    canvas.classList.add("is-ready");
    setRunning(true);

    return { colors: colors };
  }

  /* ------------------------------------------------------------------ */
  /* Theme switch (Dark Ink <-> Light Paper with circular reveal)        */
  /* ------------------------------------------------------------------ */
  function themeController(shader) {
    var btn = $("#theme-toggle");
    var metaTheme = $('meta[name="theme-color"]');
    function applyTheme(t) {
      root.setAttribute("data-theme", t);
      try { localStorage.setItem("nl-theme", t); } catch (e) { /* ignore */ }
      if (metaTheme) metaTheme.setAttribute("content", t === "light" ? "#f3f0e8" : "#0d0d0c");
      if (btn) btn.setAttribute("aria-label", t === "light" ? "Switch to dark theme" : "Switch to light theme");
      if (shader) shader.colors();
    }
    applyTheme(root.getAttribute("data-theme") || "dark");
    if (!btn) return function () {};

    var busy = false;
    function toggle(ev) {
      if (busy) return;
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      var r = btn.getBoundingClientRect();
      var x = ev && ev.clientX ? ev.clientX : r.left + r.width / 2;
      var y = ev && ev.clientY ? ev.clientY : r.top + r.height / 2;
      if (!document.startViewTransition || reduce) { applyTheme(next); return; }
      busy = true;
      var vt = document.startViewTransition(function () { applyTheme(next); });
      var release = function () { busy = false; };
      vt.finished.then(release, release);
      vt.ready.then(function () {
        var rad = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        root.animate(
          { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + rad + "px at " + x + "px " + y + "px)"] },
          { duration: 720, easing: "cubic-bezier(.77,0,.18,1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(function () { /* transition skipped */ });
    }
    btn.addEventListener("click", toggle);
    return toggle;
  }

  /* ------------------------------------------------------------------ */
  /* Floating pill masthead, sliding nav indicator, back-to-top ring     */
  /* ------------------------------------------------------------------ */
  function mastheadEngine() {
    var nav = $("#masthead");
    var navProgress = $("#nav-progress");
    var navLinks = $("#nav-links");
    var indicator = $(".nav-indicator");
    var toTop = $("#to-top");
    var toTopProg = $("#to-top-prog");
    var toggle = $("#nav-toggle");
    var panel = $("#nav-panel");
    var drawerOpen = false;

    function setDrawer(open) {
      drawerOpen = open;
      if (toggle) toggle.setAttribute("aria-expanded", String(open));
      if (panel) panel.setAttribute("data-open", String(open));
      if (open && nav) nav.classList.remove("is-hidden");
    }
    if (toggle && panel) {
      toggle.addEventListener("click", function () { setDrawer(!drawerOpen); });
      $$("a", panel).forEach(function (a) {
        a.addEventListener("click", function () { setDrawer(false); });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && drawerOpen) setDrawer(false);
      });
    }

    var hoverLink = null;
    function moveIndicator() {
      if (!navLinks || !indicator) return;
      var target = hoverLink || $("a[aria-current='page']", navLinks);
      if (!target || !navLinks.offsetParent) { indicator.classList.remove("is-on"); return; }
      indicator.style.setProperty("--x", target.offsetLeft + "px");
      indicator.style.setProperty("--w", target.offsetWidth + "px");
      indicator.classList.add("is-on");
    }
    if (navLinks) {
      $$("a", navLinks).forEach(function (a) {
        a.addEventListener("mouseenter", function () { hoverLink = a; moveIndicator(); });
        a.addEventListener("focus", function () { hoverLink = a; moveIndicator(); });
        a.addEventListener("blur", function () { hoverLink = null; moveIndicator(); });
      });
      navLinks.addEventListener("mouseleave", function () { hoverLink = null; moveIndicator(); });
      window.addEventListener("resize", moveIndicator, { passive: true });
      moveIndicator();
    }

    var lastY = window.scrollY;
    var ticking = false;
    function updateScroll() {
      ticking = false;
      var y = window.scrollY;
      var vh = window.innerHeight;
      var max = document.documentElement.scrollHeight - vh;
      var p = max > 0 ? clamp(y / max, 0, 1) : 0;

      if (navProgress) navProgress.style.setProperty("--p", p.toFixed(4));
      if (nav) {
        nav.classList.toggle("is-scrolled", y > 20);
        if (!drawerOpen) {
          if (y > lastY + 8 && y > 460) nav.classList.add("is-hidden");
          else if (y < lastY - 8 || y < 460) nav.classList.remove("is-hidden");
        }
      }
      lastY = y;

      if (toTop) toTop.classList.toggle("is-visible", y > vh * 0.85 && y < max - 220);
      if (toTopProg) toTopProg.style.strokeDashoffset = (163.4 * (1 - p)).toFixed(2);
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); }
    }, { passive: true });
    updateScroll();

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Pointer craft: card spotlights, magnetic buttons & cursor ring      */
  /* ------------------------------------------------------------------ */
  function pointerCraft() {
    if (!fine || reduce) return;

    $$(".pcard, .onboard-card, .card, .hero-panel").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left).toFixed(1) + "px");
        card.style.setProperty("--my", (e.clientY - r.top).toFixed(1) + "px");
      }, { passive: true });
    });

    $$("[data-magnetic]").forEach(function (el) {
      var s = parseFloat(el.getAttribute("data-magnetic-strength")) || 0.2;
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--tx", ((e.clientX - (r.left + r.width / 2)) * s).toFixed(1) + "px");
        el.style.setProperty("--ty", ((e.clientY - (r.top + r.height / 2)) * s).toFixed(1) + "px");
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--tx", "0px");
        el.style.setProperty("--ty", "0px");
      });
    });

    var cursor = $(".cursor");
    var ring = $(".c-ring");
    var cLabel = $(".c-label");
    if (!cursor || !ring) return;
    root.classList.add("has-cursor");
    var cx = -100, cy = -100, tx = -100, ty = -100, seen = false;
    cursor.classList.add("is-hidden");
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!seen) { seen = true; cx = tx; cy = ty; cursor.classList.remove("is-hidden"); }
      var t = e.target && e.target.closest ? e.target.closest("[data-cursor], a, button, input, select, [role='tab'], [role='option']") : null;
      var label = t && t.hasAttribute("data-cursor") ? t.getAttribute("data-cursor") : "";
      cursor.classList.toggle("is-label", !!label);
      cursor.classList.toggle("is-hover", !!t && !label);
      if (label && cLabel) cLabel.textContent = label;
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { seen = false; cursor.classList.add("is-hidden"); });
    (function follow() {
      cx = lerp(cx, tx, 0.2);
      cy = lerp(cy, ty, 0.2);
      ring.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  /* ------------------------------------------------------------------ */
  /* Command Palette (⌘K / Ctrl+K / "/")                                 */
  /* ------------------------------------------------------------------ */
  function commandPalette(toggleThemeFn) {
    var dlg = $("#cmdk");
    var input = $("#cmdk-input");
    var list = $("#cmdk-list");
    var openBtn = $("#cmdk-open");
    if (!dlg || !input || !list) return;

    var ITEMS = [
      { group: "Solutions", title: "Northlatch Sentinel", meta: "Flagship Autonomous Penetration Testing · /sentinel", href: "/sentinel", ico: "01" },
      { group: "Solutions", title: "Synappse", meta: "Collaborative AI Team Workspace · synappse.work", href: "https://synappse.work", ico: "02" },
      { group: "Solutions", title: "GridFrames", meta: "Northlatch Managed PaaS · gridframes.app", href: "https://gridframes.app", ico: "03" },
      { group: "Solutions", title: "Xlaunch", meta: "21-Tool Autonomous Coding Harness · xlaunch.work", href: "https://xlaunch.work", ico: "04" },
      { group: "Solutions", title: "Kestrel AI Engine", meta: "Private Offline macOS LLMs & Speech · GitHub", href: "https://github.com/0xda7/kestrel", ico: "05" },
      { group: "Solutions", title: "ProtocolX Verify", meta: "5-Gate Move CI Verification · /verify", href: "/verify", ico: "06" },
      { group: "Solutions", title: "AI Gateways & Routers", meta: "44-Provider / 111-Model Failover Router · GitHub", href: "https://github.com/Northlatch-Labs-LLC/xlaunch-gateway", ico: "07" },
      { group: "Solutions", title: "Hivex", meta: "Loopback Agent Control Plane · GitHub", href: "https://github.com/Northlatch-Labs-LLC/hivex", ico: "08" },
      { group: "Solutions", title: "Kestrel Surgical", meta: "Local Operative Notes & CPT Pilot · GitHub", href: "https://github.com/0xda7/kestrel-surgical-site", ico: "09" },
      { group: "Solutions", title: "Weir Social", meta: "Creator & AI Citizen Network · /weir", href: "/weir", ico: "10" },
      { group: "Solutions", title: "ProtocolX", meta: "Provably Fair On-Chain Draws · protocolx.io", href: "https://protocolx.io", ico: "11" },
      { group: "Solutions", title: "Sui Move Security Skills", meta: "9 Sui Vulnerability Detectors · GitHub", href: "https://github.com/Northlatch-Labs-LLC/sui-move-security-skills", ico: "12" },
      { group: "Pages", title: "Book 72h Sentinel Audit", meta: "Contact & Direct Engineering Scoping", href: "/contact#topic-sentinel", ico: "->" },
      { group: "Pages", title: "How to Start", meta: "Product Setup & Onboarding Playbooks", href: "/start", ico: "->" },
      { group: "Pages", title: "On-Chain Verification & Proof", meta: "Mainnet Addresses & Bundle Spec", href: "/on-chain", ico: "->" },
      { group: "Pages", title: "Autonomous Production Agents", meta: "Wren & Heron Policy-Bounded Architecture", href: "/agents", ico: "->" },
      { group: "Pages", title: "Contact Sales & Engineering", meta: "Direct Principal Inbox · hello@projectxprotocol.dev", href: "/contact", ico: "->" },
      { group: "Actions", title: "Copy Direct Email", meta: EMAIL, ico: "@", act: function () { copyText(EMAIL, "Copied " + EMAIL); } },
      { group: "Actions", title: "Toggle Dark / Light Theme", meta: "Switch Ink / Paper color mode", ico: "*", act: function () { toggleThemeFn(); } }
    ];

    var cmdIdx = 0;
    var cmdMatches = [];

    function render(q) {
      q = (q || "").trim().toLowerCase();
      cmdMatches = ITEMS.filter(function (it) {
        return !q || (it.title + " " + it.meta + " " + it.group).toLowerCase().indexOf(q) >= 0;
      });
      cmdIdx = 0;
      list.textContent = "";
      if (!cmdMatches.length) {
        var emp = document.createElement("div");
        emp.className = "cmdk-empty";
        emp.textContent = 'No matches for "' + q + '"';
        list.appendChild(emp);
        return;
      }
      var lastGroup = "";
      cmdMatches.forEach(function (it, i) {
        if (it.group !== lastGroup) {
          lastGroup = it.group;
          var gh = document.createElement("div");
          gh.className = "cmdk-group";
          gh.textContent = lastGroup;
          list.appendChild(gh);
        }
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmdk-item";
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(i === 0));
        btn.innerHTML =
          '<span class="ci-ico"></span>' +
          '<span class="ci-main"><span class="ci-title"></span><span class="ci-meta"></span></span>' +
          '<span class="ci-go">&#8629;</span>';
        $(".ci-ico", btn).textContent = it.ico;
        $(".ci-title", btn).textContent = it.title;
        $(".ci-meta", btn).textContent = it.meta;
        btn.addEventListener("mousemove", function () { select(i); });
        btn.addEventListener("click", function () { run(i); });
        list.appendChild(btn);
      });
    }

    function select(i) {
      cmdIdx = i;
      $$(".cmdk-item", list).forEach(function (b, k) {
        b.setAttribute("aria-selected", String(k === i));
        if (k === i) b.scrollIntoView({ block: "nearest" });
      });
    }

    function run(i) {
      var it = cmdMatches[i];
      if (!it) return;
      dlg.close();
      if (it.act) { it.act(); return; }
      if (it.href) window.location.href = it.href;
    }

    function open() {
      input.value = "";
      render("");
      if (!dlg.open) dlg.showModal();
      setTimeout(function () { input.focus(); }, 20);
    }

    if (openBtn) openBtn.addEventListener("click", open);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (cmdMatches.length) select((cmdIdx + 1) % cmdMatches.length); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (cmdMatches.length) select((cmdIdx - 1 + cmdMatches.length) % cmdMatches.length); }
      else if (e.key === "Enter") { e.preventDefault(); run(cmdIdx); }
    });
    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dlg.open) dlg.close(); else open();
        return;
      }
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        var tag = (document.activeElement && document.activeElement.tagName) || "";
        if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
          e.preventDefault();
          open();
        }
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Solution matcher tabs, year stamp, cookie notice                    */
  /* ------------------------------------------------------------------ */
  function solutionMatcher() {
    var mRoot = $("[data-matcher]");
    if (!mRoot) return;
    var tabs = $$("[role='tab']", mRoot);
    var panels = $$("[role='tabpanel']", mRoot);
    function activate(id) {
      tabs.forEach(function (tab) {
        var on = tab.getAttribute("data-target") === id;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-panel") !== id;
      });
    }
    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () { activate(tab.getAttribute("data-target")); });
      tab.addEventListener("keydown", function (e) {
        var next = -1;
        if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
        if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
        if (next >= 0) {
          e.preventDefault();
          tabs[next].focus();
          activate(tabs[next].getAttribute("data-target"));
        }
      });
    });
  }

  function year() {
    $$("[data-year]").forEach(function (y) {
      y.textContent = String(new Date().getFullYear());
    });
  }

  function cookieNotice() {
    var bar = $("#cookie-bar");
    var btn = $("#cookie-accept");
    if (!bar || !btn) return;
    var KEY = "nl_cookie_notice";
    var seen = false;
    try { seen = localStorage.getItem(KEY) === "1"; } catch (e) { seen = false; }
    if (seen) return;
    bar.hidden = false;
    btn.addEventListener("click", function () {
      try { localStorage.setItem(KEY, "1"); } catch (e) { /* ignore */ }
      bar.hidden = true;
    });
  }

  function boot() {
    revealEngine();
    var shader = initShader();
    var toggleThemeFn = themeController(shader);
    mastheadEngine();
    pointerCraft();
    commandPalette(toggleThemeFn);
    copyButtons();
    solutionMatcher();
    year();
    cookieNotice();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
