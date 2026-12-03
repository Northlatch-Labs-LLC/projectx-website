/* ==========================================================================
   0xda7 · Northlatch Labs — interaction engine
   No dependencies. Progressive enhancement: every feature degrades cleanly.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var EMAIL = "hello@projectxprotocol.dev";

  window.__nlReady = true;

  /* ------------------------------------------------------------------ */
  /* Toast, clipboard, vCard                                             */
  /* ------------------------------------------------------------------ */
  var toastEl = $("#toast");
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }

  function copyEmail() {
    var done = function () { toast("Copied " + EMAIL); };
    var fallback = function () {
      var ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast(EMAIL); }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(done, fallback);
    } else {
      fallback();
    }
  }

  function downloadVCard() {
    var vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:0xda7;;;;",
      "FN:0xda7 — Northlatch Labs",
      "ORG:Northlatch Labs LLC",
      "TITLE:Founder & Principal Engineer",
      "EMAIL;TYPE=WORK:" + EMAIL,
      "URL:https://northlatch.tech",
      "URL:https://projectxprotocol.dev",
      "END:VCARD"
    ].join("\r\n");
    var url = URL.createObjectURL(new Blob([vcf], { type: "text/vcard" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "0xda7-Northlatch-Labs.vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    toast("Saved 0xda7-Northlatch-Labs.vcf");
  }

  /* ------------------------------------------------------------------ */
  /* Kinetic type: split headings into masked words                      */
  /* ------------------------------------------------------------------ */
  function splitWords(el) {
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
  }
  $$("[data-split]").forEach(splitWords);
  var heroTitle = $("#hero-title");
  if (heroTitle) heroTitle.style.setProperty("--base", "80ms");

  /* ------------------------------------------------------------------ */
  /* Scramble + counters (fired on reveal)                               */
  /* ------------------------------------------------------------------ */
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#·";
  function scramble(el) {
    if (el.__scrambled || reduce) return;
    el.__scrambled = true;
    var finalText = el.textContent;
    el.setAttribute("aria-label", finalText);
    var len = finalText.length;
    var start = performance.now();
    var dur = 950;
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

  function countUp(el) {
    if (el.__counted) return;
    el.__counted = true;
    var target = parseFloat(el.getAttribute("data-count"));
    if (reduce || !isFinite(target)) { el.textContent = String(target); return; }
    var start = performance.now();
    var dur = 1700;
    el.textContent = "0";
    (function frame(now) {
      var p = clamp((now - start) / dur, 0, 1);
      var e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      el.textContent = String(Math.round(target * e));
      if (p < 1) requestAnimationFrame(frame); else el.textContent = String(target);
    })(start);
  }

  function onRevealed(el) {
    if (el.hasAttribute("data-scramble")) scramble(el);
    $$("[data-scramble]", el).forEach(scramble);
    if (el.hasAttribute("data-count")) countUp(el);
    $$("[data-count]", el).forEach(countUp);
  }

  /* ------------------------------------------------------------------ */
  /* Reveal observer (batched stagger)                                   */
  /* ------------------------------------------------------------------ */
  var heroOrder = { meta: 0, lede: 4, ctas: 5, card: 5, metrics: 6 };
  $$("[data-hero]").forEach(function (el) {
    var key = el.classList.contains("hero-meta") ? "meta"
      : el.classList.contains("hero-lede") ? "lede"
      : el.classList.contains("hero-ctas") ? "ctas"
      : el.classList.contains("bz-wrap") ? "card" : "metrics";
    el.style.setProperty("--d", heroOrder[key]);
  });

  function startReveals() {
    var targets = $$("[data-reveal], [data-split]");
    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("in"); onRevealed(el); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
      batch.forEach(function (el, i) {
        if (!el.hasAttribute("data-hero")) el.style.setProperty("--d", i);
        el.classList.add("in");
        io.unobserve(el);
        onRevealed(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------ */
  /* Intro curtain (first visit per session)                             */
  /* ------------------------------------------------------------------ */
  function runIntro(done) {
    var seen = false;
    try { seen = sessionStorage.getItem("nl-intro") === "1"; sessionStorage.setItem("nl-intro", "1"); } catch (e) { seen = true; }
    if (reduce || seen) { done(); return; }
    var el = document.createElement("div");
    el.className = "intro";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="intro-in">' +
        '<svg class="intro-mark" viewBox="0 0 200 200"><path d="M30 30L95 100L30 170"/><path class="acc" d="M170 30L105 100L170 170"/></svg>' +
        '<div class="intro-meta"><span>0xda7 · Northlatch Labs</span><span class="intro-count">000</span></div>' +
      "</div>";
    document.body.appendChild(el);
    var count = $(".intro-count", el);
    var start = performance.now();
    var dur = 1000;
    (function tick(now) {
      var p = clamp((now - start) / dur, 0, 1);
      var e = 1 - Math.pow(1 - p, 3);
      count.textContent = ("00" + Math.round(e * 100)).slice(-3);
      if (p < 1) { requestAnimationFrame(tick); return; }
      el.classList.add("is-out");
      setTimeout(done, 260);
      setTimeout(function () { el.remove(); }, 1200);
    })(start);
  }

  /* ------------------------------------------------------------------ */
  /* Hero WebGL: living topographic contour field                        */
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
    var hero = $(".hero");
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
    var time = 12;
    var last = 0;
    var running = false;
    var inView = true;
    var raf = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1 : 1.5);
      W = Math.max(1, Math.round(canvas.clientWidth * dpr));
      H = Math.max(1, Math.round(canvas.clientHeight * dpr));
      canvas.width = W;
      canvas.height = H;
      gl.viewport(0, 0, W, H);
      gl.uniform2f(u.r, W, H);
      if (!mouse.x) { mouse.x = mouse.tx = W * 0.74; mouse.y = mouse.ty = H * 0.62; }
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

    return { resize: resize, colors: colors };
  }
  var shader = initShader();

  /* ------------------------------------------------------------------ */
  /* Theme switch with circular view transition                          */
  /* ------------------------------------------------------------------ */
  var themeBtn = $("#theme-toggle");
  var metaTheme = $('meta[name="theme-color"]');
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("nl-theme", t); } catch (e) { /* ignore */ }
    if (metaTheme) metaTheme.setAttribute("content", t === "light" ? "#f3f0e8" : "#0d0d0c");
    if (shader) shader.colors();
  }
  var themeBusy = false;
  function toggleTheme(ev) {
    if (themeBusy) return;
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    var r = themeBtn.getBoundingClientRect();
    var x = ev && ev.clientX ? ev.clientX : r.left + r.width / 2;
    var y = ev && ev.clientY ? ev.clientY : r.top + r.height / 2;
    if (!document.startViewTransition || reduce) { applyTheme(next); return; }
    themeBusy = true;
    var vt = document.startViewTransition(function () { applyTheme(next); });
    var release = function () { themeBusy = false; };
    vt.finished.then(release, release);
    vt.ready.then(function () {
      var rad = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      root.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + rad + "px at " + x + "px " + y + "px)"] },
        { duration: 760, easing: "cubic-bezier(.77,0,.18,1)", pseudoElement: "::view-transition-new(root)" }
      );
    }).catch(function () { /* transition skipped */ });
  }
  themeBtn.addEventListener("click", toggleTheme);
  applyTheme(root.getAttribute("data-theme") || "dark");

  /* ------------------------------------------------------------------ */
  /* Header: hide-on-scroll, progress, scroll-spy, sliding indicator     */
  /* ------------------------------------------------------------------ */
  var nav = $("#masthead");
  var navProgress = $("#nav-progress");
  var navLinks = $("#nav-links");
  var indicator = $(".nav-indicator");
  var chapters = $("#chapters");
  var toTop = $("#to-top");
  var toTopProg = $("#to-top-prog");
  var spyIds = ["products", "process", "architecture", "engage"];
  var spySecs = spyIds.map(function (id) { return document.getElementById(id); });
  var spyLinks = $$("[data-spy]");
  var activeId = null;
  var hoverLink = null;
  var lastY = window.scrollY;
  var ticking = false;

  function moveIndicator() {
    var target = hoverLink || $("a.is-active", navLinks);
    if (!target || !navLinks.offsetParent) { indicator.classList.remove("is-on"); return; }
    indicator.style.setProperty("--x", target.offsetLeft + "px");
    indicator.style.setProperty("--w", target.offsetWidth + "px");
    indicator.classList.add("is-on");
  }
  $$("a", navLinks).forEach(function (a) {
    a.addEventListener("mouseenter", function () { hoverLink = a; moveIndicator(); });
    a.addEventListener("focus", function () { hoverLink = a; moveIndicator(); });
    a.addEventListener("blur", function () { hoverLink = null; moveIndicator(); });
  });
  navLinks.addEventListener("mouseleave", function () { hoverLink = null; moveIndicator(); });

  /* Hero parallax */
  var heroCanvas = $("#hero-canvas");
  var heroWrap = $(".hero > .wrap");
  function updateParallax(y) {
    if (reduce) return;
    var vh = window.innerHeight;
    if (y > vh * 1.3) return;
    if (heroCanvas) heroCanvas.style.transform = "translate3d(0," + (y * 0.35).toFixed(1) + "px,0)";
    if (heroWrap) {
      heroWrap.style.opacity = clamp(1 - y / (vh * 0.95), 0, 1).toFixed(3);
      heroWrap.style.transform = "translate3d(0," + (y * 0.12).toFixed(1) + "px,0)";
    }
  }

  function updateScroll() {
    ticking = false;
    var y = window.scrollY;
    var vh = window.innerHeight;
    var max = document.documentElement.scrollHeight - vh;
    var p = max > 0 ? clamp(y / max, 0, 1) : 0;

    navProgress.style.setProperty("--p", p.toFixed(4));
    nav.classList.toggle("is-scrolled", y > 20);
    if (!drawerOpen) {
      if (y > lastY + 6 && y > 520) nav.classList.add("is-hidden");
      else if (y < lastY - 6 || y < 520) nav.classList.remove("is-hidden");
    }
    lastY = y;

    toTop.classList.toggle("is-visible", y > vh * 0.9 && y < max - 260);
    toTopProg.style.strokeDashoffset = (163.4 * (1 - p)).toFixed(2);
    chapters.classList.toggle("is-visible", y > vh * 0.7);

    var current = null;
    for (var i = 0; i < spySecs.length; i++) {
      if (spySecs[i] && spySecs[i].getBoundingClientRect().top <= vh * 0.45) current = spyIds[i];
    }
    if (current !== activeId) {
      activeId = current;
      spyLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-spy") === current); });
      moveIndicator();
    }

    updateProcess();
    updateParallax(y);
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  /* ------------------------------------------------------------------ */
  /* Mobile menu                                                         */
  /* ------------------------------------------------------------------ */
  var navToggle = $("#nav-toggle");
  var drawer = $("#mobile-drawer");
  var drawerOpen = false;
  function setDrawer(open) {
    drawerOpen = open;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    drawer.setAttribute("data-open", String(open));
    root.style.overflow = open ? "hidden" : "";
    if (open) nav.classList.remove("is-hidden");
  }
  navToggle.addEventListener("click", function () { setDrawer(!drawerOpen); });
  drawer.addEventListener("click", function (e) {
    if (e.target.closest("a")) setDrawer(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawerOpen) { setDrawer(false); navToggle.focus(); }
  });

  /* ------------------------------------------------------------------ */
  /* 3D business card: tilt, glare, flip                                 */
  /* ------------------------------------------------------------------ */
  var bizcard = $("#bizcard");
  var bzTilt = $("#bz-tilt");
  var bzFront = $("#bz-front");
  var bzBack = $("#bz-back");
  function flipCard() {
    var flipped = bizcard.getAttribute("data-flipped") !== "true";
    bizcard.setAttribute("data-flipped", String(flipped));
    if (flipped) { bzFront.setAttribute("inert", ""); bzBack.removeAttribute("inert"); }
    else { bzBack.setAttribute("inert", ""); bzFront.removeAttribute("inert"); }
  }
  bizcard.addEventListener("click", function (e) {
    if (e.target.closest("a")) return;
    flipCard();
  });
  $("#bz-flip").addEventListener("click", flipCard);
  if (fine && !reduce) {
    var glares = $$(".bz-glare", bizcard);
    bzTilt.addEventListener("pointermove", function (e) {
      var r = bzTilt.getBoundingClientRect();
      var x = clamp((e.clientX - r.left) / r.width, 0, 1);
      var y = clamp((e.clientY - r.top) / r.height, 0, 1);
      bzTilt.style.setProperty("--ry", ((x - 0.5) * 16).toFixed(2) + "deg");
      bzTilt.style.setProperty("--rx", ((0.5 - y) * 12).toFixed(2) + "deg");
      glares.forEach(function (g) {
        g.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
        g.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
      });
    });
    bzTilt.addEventListener("pointerleave", function () {
      bzTilt.style.setProperty("--rx", "0deg");
      bzTilt.style.setProperty("--ry", "0deg");
    });
  }

  /* ------------------------------------------------------------------ */
  /* Magnetic buttons + cursor follower                                  */
  /* ------------------------------------------------------------------ */
  if (fine && !reduce) {
    $$("[data-magnetic]").forEach(function (el) {
      var s = parseFloat(el.getAttribute("data-magnetic-strength")) || 0.22;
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

    root.classList.add("has-cursor");
    var cursor = $(".cursor");
    var ring = $(".c-ring");
    var cLabel = $(".c-label");
    var cx = -100, cy = -100, tx = -100, ty = -100, seen = false;
    cursor.classList.add("is-hidden");
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!seen) { seen = true; cx = tx; cy = ty; cursor.classList.remove("is-hidden"); }
      var t = e.target && e.target.closest ? e.target.closest("[data-cursor], a, button, input, [role='option']") : null;
      var label = t && t.hasAttribute("data-cursor") ? t.getAttribute("data-cursor") : "";
      cursor.classList.toggle("is-label", !!label);
      cursor.classList.toggle("is-hover", !!t && !label);
      if (label) cLabel.textContent = label;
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
  /* Solutions: spotlight, filters, product dialog                       */
  /* ------------------------------------------------------------------ */
  var grid = $("#prod-grid");
  var cards = $$(".p-card", grid);
  var filtersEl = $("#filters");
  var filterPill = $(".filter-pill", filtersEl);
  var filterBtns = $$(".filter-btn", filtersEl);

  grid.addEventListener("pointermove", function (e) {
    var c = e.target.closest(".p-card");
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
    c.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
  });

  function moveFilterPill() {
    var b = $('[aria-pressed="true"]', filtersEl);
    if (!b) return;
    filterPill.style.setProperty("--x", b.offsetLeft + "px");
    filterPill.style.setProperty("--y", b.offsetTop + "px");
    filterPill.style.setProperty("--w", b.offsetWidth + "px");
    filterPill.style.setProperty("--h", b.offsetHeight + "px");
  }

  function applyFilter(f) {
    filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === f)); });
    moveFilterPill();
    var active = $('[aria-pressed="true"]', filtersEl);
    if (active && filtersEl.scrollWidth > filtersEl.clientWidth) {
      filtersEl.scrollTo({ left: Math.max(0, active.offsetLeft - 24), behavior: reduce ? "auto" : "smooth" });
    }
    var visible = [];
    cards.forEach(function (c) {
      var show = f === "all" || c.getAttribute("data-cat") === f;
      c.hidden = !show;
      c.classList.remove("s6");
      if (show) visible.push(c);
    });
    grid.classList.toggle("is-filtered", f !== "all");
    var n = visible.length;
    visible.forEach(function (c, i) {
      if (f !== "all" && (n === 2 || n === 4 || (n === 5 && i >= 3))) c.classList.add("s6");
      c.style.setProperty("--d", i);
      c.classList.add("in");
      onRevealed(c);
      if (!reduce) {
        c.style.animation = "none";
        void c.offsetWidth;
        c.style.animation = "";
      }
    });
  }
  filterBtns.forEach(function (b) {
    b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter")); });
  });

  var CATS = {
    ai: "AI Teams, Cloud & Routing",
    local: "Private On-Device & Clinical AI",
    social: "Security, Social & Promotions"
  };
  var pd = $("#product-dialog");
  var pdBody = $(".pd-body", pd);
  var pdPanel = $(".pd-panel", pd);
  var pdCurrent = null;
  var txt = function (card, sel) { var n = $(sel, card); return n ? n.textContent.trim() : ""; };

  function fillProduct(card) {
    pdCurrent = card;
    $("#pd-idx").textContent = txt(card, ".p-idx");
    var st = $(".p-status", card);
    var pdStatus = $("#pd-status");
    pdStatus.textContent = st.textContent;
    pdStatus.className = st.className;
    $("#pd-icon").innerHTML = $(".p-icon", card).innerHTML;
    $("#pd-name").textContent = txt(card, ".p-name");
    $("#pd-sub").textContent = txt(card, ".p-sub");
    $("#pd-desc").textContent = txt(card, ".p-desc");
    $("#pd-cat").textContent = CATS[card.getAttribute("data-cat")] || "";
    $("#pd-spec").textContent = txt(card, ".p-spec");
    var domain = card.getAttribute("data-domain");
    var link = document.createElement("a");
    link.href = "https://" + domain;
    link.textContent = domain;
    $("#pd-domain").replaceChildren(link);
    var actions = $("#pd-actions");
    actions.replaceChildren();
    $$(".p-actions a", card).forEach(function (a, i) {
      var n = a.cloneNode(true);
      n.className = i === 0 ? "btn btn-accent" : "btn";
      actions.appendChild(n);
    });
  }
  function openProduct(card) {
    fillProduct(card);
    if (!pd.open) pd.showModal();
    pdPanel.scrollTop = 0;
  }
  function stepProduct(dir) {
    var list = cards.filter(function (c) { return !c.hidden; });
    var i = list.indexOf(pdCurrent);
    fillProduct(list[(i + dir + list.length) % list.length]);
    pdPanel.scrollTop = 0;
    if (!reduce && pdBody.animate) {
      pdBody.animate(
        [{ opacity: 0, transform: "translateX(" + (dir * 18) + "px)" }, { opacity: 1, transform: "none" }],
        { duration: 450, easing: "cubic-bezier(.16,1,.3,1)" }
      );
    }
  }
  grid.addEventListener("click", function (e) {
    var card = e.target.closest(".p-card");
    if (!card) return;
    if (e.target.closest("[data-open-product]")) { openProduct(card); return; }
    if (e.target.closest("a, button")) return;
    if (String(window.getSelection ? window.getSelection() : "").length) return;
    openProduct(card);
  });
  $("#pd-close").addEventListener("click", function () { pd.close(); });
  $("#pd-prev").addEventListener("click", function () { stepProduct(-1); });
  $("#pd-next").addEventListener("click", function () { stepProduct(1); });
  pd.addEventListener("click", function (e) { if (e.target === pd) pd.close(); });
  pd.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") stepProduct(1);
    else if (e.key === "ArrowLeft") stepProduct(-1);
  });

  /* ------------------------------------------------------------------ */
  /* Process: pinned horizontal scroll on large screens                  */
  /* ------------------------------------------------------------------ */
  var proc = $("#process");
  var track = $("#process-track");
  var procBar = $("#process-bar");
  var pinned = false;
  var procDist = 0;
  function setupProcess() {
    var want = !reduce && window.innerWidth > 1040 && window.innerHeight > 620;
    if (want !== pinned) {
      pinned = want;
      proc.classList.toggle("is-pinned", pinned);
    }
    if (pinned) {
      var steps = $$(".step", track);
      var lastStep = steps[steps.length - 1];
      var padR = parseFloat(getComputedStyle(track).paddingRight) || 0;
      procDist = Math.max(0, lastStep.offsetLeft + lastStep.offsetWidth + padR - window.innerWidth);
      proc.style.height = (procDist + window.innerHeight) + "px";
    } else {
      proc.style.height = "";
      track.style.removeProperty("--x");
    }
    updateProcess();
  }
  function updateProcess() {
    if (!pinned) return;
    var r = proc.getBoundingClientRect();
    var total = proc.offsetHeight - window.innerHeight;
    var p = total > 0 ? clamp(-r.top / total, 0, 1) : 0;
    track.style.setProperty("--x", (-p * procDist).toFixed(1) + "px");
    procBar.style.setProperty("--p", p.toFixed(4));
  }

  /* ------------------------------------------------------------------ */
  /* Engagement configurator                                             */
  /* ------------------------------------------------------------------ */
  var TRACKS = {
    sentinel: {
      title: "Northlatch Sentinel — 72h Audit & PTaaS",
      body: "Verify domain ownership via DNS TXT and signed Rules of Engagement, then receive verified HTTP PoC receipts, an Executive PDF, SOC 2 / OWASP mapping, SHA-256 verification bundle, and 1 free retest pass within 72 hours (with seamless upgrade to Continuous PTaaS; pricing shared immediately upon inquiry).",
      sla: "72-Hour Audit / 1-Day Scope",
      mode: "Quoted upon inquiry",
      cta: "Book Sentinel Audit",
      href: "https://northlatch.tech/contact#topic-sentinel"
    },
    custom: {
      title: "Bespoke AI, Cloud or Web3 Build",
      body: "Work directly with me—no middlemen or bloated agency retainers. Share your business goal in plain language and receive a clear scope, fixed pricing, and delivery schedule within one business day.",
      sla: "Within 1 Business Day",
      mode: "Fixed Scope or Retainer",
      cta: "Request Your Scope",
      href: "https://northlatch.tech/contact#topic-sales"
    },
    kestrel: {
      title: "Kestrel Licensing or Surgical Pilot",
      body: "Commercial dual-licensing for Kestrel AI Engine and AI Gateways gives your organization full commercial rights and support—or apply to join the free Kestrel Surgical design-partner pilot.",
      sla: "Direct Review",
      mode: "Commercial License / Free Pilot",
      cta: "Inquire on License / Pilot",
      href: "https://northlatch.tech/contact#topic-kestrel"
    },
    verify: {
      title: "ProtocolX Verify First Report",
      body: "Receive a turnkey pre-launch verification report and tamper-evident proof bundle for your Sui Move smart contracts, or roll out continuous checks across your repositories. Pricing is shared directly upon inquiry.",
      sla: "Turnkey Bundle",
      mode: "Quoted upon inquiry",
      cta: "Order First Report",
      href: "https://northlatch.tech/contact#topic-verify"
    }
  };
  var trackBtns = $$(".track-opt");
  var briefInner = $("#brief-inner");
  var briefCta = $("#brief-cta");
  var briefTimer;
  trackBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = TRACKS[btn.getAttribute("data-track")];
      if (!d) return;
      trackBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      var swap = function () {
        $("#brief-title").textContent = d.title;
        $("#brief-body").textContent = d.body;
        $("#brief-sla").textContent = d.sla;
        $("#brief-mode").textContent = d.mode;
        briefCta.href = d.href;
        briefCta.firstChild.nodeValue = d.cta + " ";
        briefInner.classList.remove("is-swapping");
      };
      clearTimeout(briefTimer);
      if (reduce) { swap(); return; }
      briefInner.classList.add("is-swapping");
      briefTimer = setTimeout(swap, 240);
    });
  });

  /* ------------------------------------------------------------------ */
  /* Command palette (⌘K / Ctrl+K / "/")                                 */
  /* ------------------------------------------------------------------ */
  var cmdk = $("#cmdk");
  var cInput = $("#cmdk-input");
  var cList = $("#cmdk-list");
  var cItems = [];
  var cShown = [];
  var cSel = 0;

  function goTo(hash) {
    var el = $(hash);
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  function visit(url) { window.location.href = url; }

  cards.forEach(function (c, i) {
    cItems.push({
      group: "Solutions",
      title: txt(c, ".p-name"),
      meta: txt(c, ".p-sub") + " · " + c.getAttribute("data-domain"),
      ico: ("0" + (i + 1)).slice(-2),
      kw: c.textContent,
      run: function () { openProduct(c); }
    });
  });
  [["Solutions", "#products", "01"], ["Process", "#process", "02"], ["Why Clients Trust Us", "#architecture", "03"], ["Work With Me", "#engage", "04"]]
    .forEach(function (s) {
      cItems.push({ group: "Sections", title: "Go to " + s[0], meta: s[1], ico: s[2], run: function () { goTo(s[1]); } });
    });
  [
    { title: "Start a Project", meta: "northlatch.tech/contact", ico: "→", run: function () { visit("https://northlatch.tech/contact"); } },
    { title: "Copy direct email", meta: EMAIL, ico: "@", run: copyEmail },
    { title: "Save contact (.vcf)", meta: "0xda7-Northlatch-Labs.vcf", ico: "↓", run: downloadVCard },
    { title: "Toggle light / dark theme", meta: "Ink & Paper", ico: "◐", run: function () { toggleTheme(); } },
    { title: "Visit company storefront", meta: "northlatch.tech", ico: "↗", run: function () { visit("https://northlatch.tech"); } },
    { title: "GitHub organization", meta: "github.com/Northlatch-Labs-LLC", ico: "↗", run: function () { visit("https://github.com/Northlatch-Labs-LLC"); } },
    { title: "Founder GitHub", meta: "github.com/0xda7", ico: "↗", run: function () { visit("https://github.com/0xda7"); } }
  ].forEach(function (a) { a.group = "Actions"; cItems.push(a); });

  function selectItem(i, scroll) {
    cSel = i;
    $$(".cmdk-item", cList).forEach(function (el) { el.setAttribute("aria-selected", String(el.id === "ci-" + i)); });
    cInput.setAttribute("aria-activedescendant", "ci-" + i);
    if (scroll) { var el = $("#ci-" + i); if (el) el.scrollIntoView({ block: "nearest" }); }
  }
  function renderCmdk() {
    var toks = cInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    cShown = cItems.filter(function (it) {
      var hay = (it.title + " " + it.meta + " " + (it.kw || "") + " " + it.group).toLowerCase();
      return toks.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    cList.replaceChildren();
    if (!cShown.length) {
      var empty = document.createElement("div");
      empty.className = "cmdk-empty";
      empty.textContent = "No matches. Try “gateway”, “Mac”, or “security”.";
      cList.appendChild(empty);
      cInput.removeAttribute("aria-activedescendant");
      return;
    }
    var lastGroup = null;
    cShown.forEach(function (it, i) {
      if (it.group !== lastGroup) {
        lastGroup = it.group;
        var g = document.createElement("div");
        g.className = "cmdk-group";
        g.setAttribute("role", "presentation");
        g.textContent = it.group;
        cList.appendChild(g);
      }
      var item = document.createElement("div");
      item.className = "cmdk-item";
      item.id = "ci-" + i;
      item.setAttribute("role", "option");
      var ico = document.createElement("span"); ico.className = "ci-ico"; ico.textContent = it.ico;
      var main = document.createElement("span"); main.className = "ci-main";
      var t = document.createElement("span"); t.className = "ci-title"; t.textContent = it.title;
      var m = document.createElement("span"); m.className = "ci-meta"; m.textContent = it.meta;
      main.appendChild(t); main.appendChild(m);
      var go = document.createElement("span"); go.className = "ci-go"; go.textContent = "↵";
      item.appendChild(ico); item.appendChild(main); item.appendChild(go);
      item.addEventListener("click", function () { runItem(i); });
      item.addEventListener("mousemove", function () { if (cSel !== i) selectItem(i, false); });
      cList.appendChild(item);
    });
    selectItem(0, false);
  }
  function runItem(i) {
    var it = cShown[i];
    if (!it) return;
    cmdk.close();
    setTimeout(it.run, 30);
  }
  function openCmdk() {
    if (pd.open) pd.close();
    if (drawerOpen) setDrawer(false);
    cInput.value = "";
    renderCmdk();
    if (!cmdk.open) cmdk.showModal();
    cInput.focus();
  }
  cInput.addEventListener("input", renderCmdk);
  cInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); if (cShown.length) selectItem(Math.min(cShown.length - 1, cSel + 1), true); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (cShown.length) selectItem(Math.max(0, cSel - 1), true); }
    else if (e.key === "Enter") { e.preventDefault(); runItem(cSel); }
  });
  cmdk.addEventListener("click", function (e) { if (e.target === cmdk) cmdk.close(); });
  $("#cmdk-open").addEventListener("click", openCmdk);
  document.addEventListener("keydown", function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault();
      if (cmdk.open) cmdk.close(); else openCmdk();
    } else if (e.key === "/" && !cmdk.open && !pd.open && !/INPUT|TEXTAREA|SELECT/.test(tag)) {
      e.preventDefault();
      openCmdk();
    }
  });
  if (!/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)) {
    $$(".kbd").forEach(function (k) { if (k.textContent.indexOf("⌘") !== -1) k.textContent = "Ctrl K"; });
  }

  /* ------------------------------------------------------------------ */
  /* Global actions                                                      */
  /* ------------------------------------------------------------------ */
  $("#btn-copy-email").addEventListener("click", copyEmail);
  $("#btn-vcard").addEventListener("click", downloadVCard);
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-action]");
    if (!a) return;
    var act = a.getAttribute("data-action");
    if (act === "copy-email") copyEmail();
    else if (act === "vcard") downloadVCard();
    else if (act === "cmdk") openCmdk();
  });

  /* ------------------------------------------------------------------ */
  /* Layout lifecycle                                                    */
  /* ------------------------------------------------------------------ */
  function relayout() {
    if (drawerOpen && window.innerWidth > 1040) setDrawer(false);
    setupProcess();
    moveFilterPill();
    moveIndicator();
    if (shader) shader.resize();
    updateScroll();
  }
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(relayout, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  window.addEventListener("load", relayout);

  /* ------------------------------------------------------------------ */
  /* Cookie & functional storage notice                                  */
  /* ------------------------------------------------------------------ */
  function initCookieNotice() {
    var bar = $("#cookie-bar");
    var btn = $("#cookie-accept");
    if (!bar || !btn) return;
    var KEY = "nl-cookie-notice";
    var seen = false;
    try { seen = localStorage.getItem(KEY) === "1"; } catch (e) { seen = false; }
    if (seen) return;
    bar.hidden = false;
    btn.addEventListener("click", function () {
      try { localStorage.setItem(KEY, "1"); } catch (e) { /* ignore */ }
      bar.hidden = true;
    });
  }

  setupProcess();
  moveFilterPill();
  updateScroll();
  runIntro(function () {
    startReveals();
    initCookieNotice();
  });
})();
