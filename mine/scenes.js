/* Walkthroughs that play like a screen recording.
   Each scene is a 960x540 desktop driven by one GSAP timeline, so it can be paused,
   scrubbed and replayed. Only tweens and set() are used: that is what keeps scrubbing exact. */
(() => {
  if (!window.gsap) return;
  const W = 960, H = 540;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  // Same "random" numbers every time, so a replay looks identical.
  function random(seed) {
    return () => {
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /** Small vocabulary for writing scenes: move, click, type, show, hide, hold, chapter. */
  class Director {
    constructor(stage, tl) {
      this.stage = stage;
      this.tl = tl;
      this.rand = random(7);
      this.cursor = stage.querySelector(".pc-cursor");
      this.ring = stage.querySelector(".pc-ring");
      this.cam = stage.querySelector(".pc-cam");
      this.at = { x: 620, y: 330 };
      gsap.set([this.cursor, this.ring], this.at);
    }
    $(target) { return typeof target === "string" ? this.stage.querySelector(target) : target; }
    chapter(name) { this.tl.addLabel(name); return this; }
    hold(seconds) { this.tl.to({}, { duration: seconds }); return this; }
    show(target, vars = {}) { this.tl.set(this.stage.querySelectorAll(target), { autoAlpha: 1, ...vars }); return this; }
    hide(target) { this.tl.set(this.stage.querySelectorAll(target), { autoAlpha: 0 }); return this; }
    set(target, vars) { this.tl.set(this.stage.querySelectorAll(target), vars); return this; }
    open(target) {
      this.tl.fromTo(this.$(target), { autoAlpha: 0, scale: .94, y: 14 },
        { autoAlpha: 1, scale: 1, y: 0, duration: .22, ease: "power3.out", immediateRender: false });
      return this;
    }
    /** Fitts-timed move: slightly curved, lands a little short, then corrects. */
    move(target, fx = .5, fy = .5, zoom = 0) {
      const el = this.$(target);
      const scale = this.stage.getBoundingClientRect().width / W;
      const s = this.stage.getBoundingClientRect(), r = el.getBoundingClientRect();
      const x = (r.left - s.left + r.width * fx) / scale, y = (r.top - s.top + r.height * fy) / scale;
      const dx = x - this.at.x, dy = y - this.at.y, far = Math.hypot(dx, dy);
      if (far < 2) return this;
      const wide = Math.max(16, Math.min(r.width, r.height) / scale);
      const time = .23 + .166 * Math.log2(far / wide + 1);
      const bow = far * (.03 + this.rand() * .05) * (this.rand() < .5 ? -1 : 1);
      const reach = .95 + this.rand() * .04;
      const mid = { x: this.at.x + dx * .45 - dy / far * bow, y: this.at.y + dy * .45 + dx / far * bow };
      const near = { x: this.at.x + dx * reach, y: this.at.y + dy * reach };
      this.tl.to(this.cursor, { keyframes: [
        { ...mid, duration: time * .42, ease: "sine.in" },
        { ...near, duration: time * .58, ease: "power2.out" },
        { x, y, duration: .1 + this.rand() * .05, ease: "sine.out" },
      ] }, "+=0.1");
      if (zoom) this.look(x, y, zoom, "<0.12");
      // The pointer turns into a hand or a text beam once it is over the thing.
      const kind = el.closest(".dc-box") ? "beam" : el.closest(".dc-ch, .dc-option") ? "hand" : "arrow";
      this.tl.set(this.cursor.children, { opacity: 0 }, `>-${zoom ? .5 : .12}`);
      this.tl.set(this.cursor.querySelector(`.${kind}`), { opacity: 1 }, "<");
      this.at = { x, y };
      return this;
    }
    /** Moves the camera, like the zoom in a screen recording. */
    look(x, y, zoom, when = "+=0") {
      const keep = (v, size) => Math.min(0, Math.max(size - size * zoom, size / 2 - v * zoom));
      this.tl.to(this.cam, { scale: zoom, x: keep(x, W), y: keep(y, H), duration: .95, ease: "power2.inOut" }, when);
      return this;
    }
    wide() { return this.look(W / 2, H / 2, 1); }
    /** A hand at rest is never perfectly still. */
    idle(seconds) {
      const a = () => (this.rand() - .5) * 9;
      this.tl.to(this.cursor, { keyframes: [{ x: this.at.x + a(), y: this.at.y + a() }, { x: this.at.x + a(), y: this.at.y + a() }, this.at], duration: seconds, ease: "sine.inOut" });
      return this;
    }
    click(target, fx, fy, zoom) {
      this.move(target, fx, fy, zoom);
      this.tl.set(this.ring, { x: this.at.x, y: this.at.y });
      this.tl.to(this.cursor, { scale: .84, duration: .05 }, `+=${.16 + this.rand() * .12}`);
      this.tl.fromTo(this.ring, { autoAlpha: .9, scale: .2 }, { autoAlpha: 0, scale: 1, duration: .4, ease: "power2.out", immediateRender: false }, "<");
      this.tl.to(this.cursor, { scale: 1, duration: .08 }, "<0.09");
      return this;
    }
    /** Reveals the text of an element one key at a time. */
    type(target, { slip = "", slipAt = -1, on = {} } = {}) {
      const el = this.$(target);
      const letters = [...el.textContent];
      let n = 0;
      el.replaceChildren(...letters.map((ch) => Object.assign(document.createElement("span"), { className: "pc-letter", textContent: ch })));
      let before = "";
      for (const span of [...el.children]) {
        if (n === slipAt) { // one wrong key, noticed, deleted
          const wrong = Object.assign(document.createElement("span"), { className: "pc-letter", textContent: slip });
          span.before(wrong);
          this.tl.set(wrong, { display: "inline" }, "+=0.11").set(wrong, { display: "none" }, "+=0.48").to({}, { duration: .16 });
        }
        const pause = .08 + this.rand() * .13 + (before === "/" || before === " " ? .3 : 0);
        this.tl.set(span, { display: "inline" }, `+=${pause}`);
        on[n]?.();
        before = span.textContent;
        n += 1;
      }
      return this;
    }
    key(name) {
      const cap = this.$(`.pc-key[data-key="${name}"]`);
      this.tl.fromTo(cap, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .15, immediateRender: false });
      this.tl.to(cap, { y: 6, boxShadow: "0 1px 0 #777", duration: .07 }, "+=0.25");
      this.tl.to(cap, { y: 0, boxShadow: "0 6px 0 #777", duration: .1 }, "+=0.06");
      this.tl.to(cap, { autoAlpha: 0, duration: .2 }, "+=0.3");
      return this;
    }
  }

  /* ---------- The desktop: a black Windows bar, drawn at 1600 x 49 like the original ---------- */

  const block = (() => { // the little block with a face that Minecraft has on the bar
    const rnd = random(3), pick = (list) => list[Math.floor(rnd() * list.length)];
    const face = (m, colors, over = {}) => {
      let out = `<g transform="matrix(${m})">`;
      for (let y = 0; y < 8; y += 1) for (let x = 0; x < 8; x += 1) out += `<path d="M${x} ${y}h1.04v1.04h-1.04z" fill="${over[`${x},${y}`] || pick(y < 2 && colors.trim ? colors.trim : colors)}"/>`;
      return `${out}</g>`;
    };
    const dirt = ["#8a5a3c", "#79503a", "#96674a", "#6d452f"], grass = ["#69b53c", "#5aa332", "#7cc74c", "#4f942c"];
    const front = Object.assign([...dirt], { trim: grass }), side = Object.assign(dirt.map((c) => c + "dd"), { trim: grass.map((c) => c + "dd") });
    const eyes = { "1,4": "#fff", "2,4": "#241a3a", "5,4": "#241a3a", "6,4": "#fff", "3,5": "#5a3626", "4,5": "#5a3626" };
    return `<svg viewBox="0 0 24 24"><path d="M2.500 7.500 12 12.500v11L2.500 18zM21.500 7.500 12 12.500v11l9.500-5.500z" fill="#3a2419"/>${face("1.19 .625 0 1.34 2.5 7.2", front, eyes)}${face("1.19 -.625 0 1.34 12 12.2", side)}${face("1.19 .625 -1.19 .625 12 2.2", grass)}</svg>`;
  })();
  const APPS = {
    start: '<svg viewBox="0 0 24 24"><defs><linearGradient id="pcw" x2="1" y2="1"><stop stop-color="#8fdcff"/><stop offset="1" stop-color="#2a86dd"/></linearGradient></defs><path fill="url(#pcw)" d="M1 1h10.500v10.500H1zM12.500 1H23v10.500H12.500zM1 12.500h10.500V23H1zM12.500 12.500H23V23H12.500z"/></svg>',
    chrome: '<svg viewBox="0 0 24 24"><path fill="#ea4335" d="M12 12 1.610 6A12 12 0 0 1 22.390 6z"/><path fill="#fbbc04" d="M12 12V6h10.390A12 12 0 0 1 12 24l5.200-9z"/><path fill="#34a853" d="M12 12l5.200 3L12 24A12 12 0 0 1 1.610 6l5.200 9z"/><path fill="#ea4335" d="M12 6h10.390A12 12 0 0 0 1.610 6l5.200 9z"/><circle cx="12" cy="12" r="6" fill="#fff"/><circle cx="12" cy="12" r="4.700" fill="#4285f4"/></svg>',
    files: '<svg viewBox="0 0 24 24"><path fill="#e8a613" d="M1 3.500h8l2 2.200h12V20H1z"/><path fill="#ffd45c" d="M1 7h22v14.500H1z"/><path fill="#1f7fd0" d="M5.500 21.500v-4.300c0-1.500 1-2.700 2.500-2.700h8c1.500 0 2.500 1.200 2.500 2.700v4.300h-3v-3h-7v3z"/></svg>',
    steam: '<svg viewBox="0 0 24 24"><defs><linearGradient id="pcs" x2="0" y2="1"><stop stop-color="#10193a"/><stop offset=".55" stop-color="#12396b"/><stop offset="1" stop-color="#1c86c0"/></linearGradient></defs><circle cx="12" cy="12" r="11.900" fill="#fff"/><path fill="url(#pcs)" d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/></svg>',
    discord: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#5865f2"/><path fill="#fff" transform="translate(4.600 4.700) scale(.617)" d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg><em class="pc-badge">1</em>',
    minecraft: block,
  };
  const desktop = (inside, keys) => `
    <div class="pc-cam">
      <div class="pc-wall"></div>
      ${inside}
      <div class="pc-taskbar">
        ${Object.entries(APPS).map(([name, art]) => `<span class="pc-app pc-app-${name}">${art}</span>`).join("")}
        <div class="pc-tray">
          <svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>
          <svg viewBox="0 0 24 24"><path d="M15 4H2.500v13H19v-5M8 21h6M11 17v4M17 2.500h5v6h-5zM19.500 8.500V12"/></svg>
          <time>06:07<br>06/07/2026</time>
          <svg viewBox="0 0 24 24"><path d="M12 3.500a6 6 0 0 0-6 6V14l-2 3.500h16L18 14V9.500a6 6 0 0 0-6-6zM9.500 17.500a2.500 2.500 0 0 0 5 0"/></svg>
        </div>
      </div>
      <i class="pc-ring"></i>
      <div class="pc-cursor">
        <svg class="arrow" viewBox="0 0 24 24"><path d="M2 1v17.5l4.3-4.1 2.8 6.6 3-1.3-2.8-6.5h6z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg>
        <svg class="hand" viewBox="0 0 24 24"><path d="M7 11V3.2a1.7 1.7 0 0 1 3.4 0V9l6.2 1.2c1.800.4 2.6 1.5 2.4 3.3l-.8 5.5c-.2 1.5-1 2.3-2.5 2.3H10.5c-1 0-1.8-.4-2.4-1.2L3.7 14.5c-1.2-1.800.9-3.4 2.3-2z" fill="#fff" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg>
        <svg class="beam" viewBox="0 0 24 24"><path d="M5 3h3l1 1 1-1h3M9 4v16M5 21h3l1-1 1 1h3" fill="none" stroke="#fff" stroke-width="1.6"/></svg>
      </div>
    </div>
    ${keys.map((key) => `<kbd class="pc-key" data-key="${key}">${key}</kbd>`).join("")}`;

  /* ---------- Discord: the server as it looks on a 1600 pixel wide screen, black theme.
     Every position is measured from a real screen, so mind the numbers. ---------- */

  // Filled icons; "cut" is drawn in the background colour on top.
  const ui = (fill, cut = "", line = "") => `<svg class="dc-i" viewBox="0 0 24 24">${fill ? `<path d="${fill}"/>` : ""}${cut ? `<path class="cut" d="${cut}"/>` : ""}${line ? `<path class="line" d="${line}"/>` : ""}</svg>`;
  const LOCK = '<path class="cut fat" d="M15 5.500h8.500V12H15z"/><path d="M15.800 6.300h7.400v5.200h-7.400z"/><path class="line thin" d="M17.500 6.500V4.200a2 2 0 0 1 4 0v2.300"/>';
  const locked = (svg) => svg.replace("</svg>", `${LOCK}</svg>`);
  const HASH = ui("", "", "M10.500 3.500 7.500 20.500M17.500 3.500l-3 17M4.500 8.500h17M2.500 15.500h17");
  const MEGA = ui("M20 3.500v17c0 .8-.8 1.200-1.500.8L13 18H9.500v2.500c0 .6-.4 1-1 1h-2c-.6 0-1-.4-1-1V18H5V7h8l5.500-4.300c.7-.5 1.500 0 1.500.8zM3.500 7.500v10C2 17 1.500 15.500 1.500 12.500s.5-4.500 2-5z");
  const I = {
    hash: HASH, hashLock: locked(HASH), mega: MEGA, megaLock: locked(MEGA),
    lock: ui("M4 10.500C4 9.700 4.700 9 5.500 9h13c.8 0 1.500.7 1.500 1.500v9c0 1.400-1.100 2.500-2.500 2.500h-11A2.500 2.500 0 0 1 4 19.500z", "M12 13a1.600 1.600 0 0 1 .8 3v2.500h-1.600V16a1.600 1.600 0 0 1 .8-3z", "M7.500 9.500V7a4.500 4.500 0 0 1 9 0v2.500"),
    rules: ui("M5 2.500h12c1 0 1.800.8 1.800 1.800v12.400c0 1-.8 1.800-1.800 1.800H5c-1 0-1.800-.8-1.800-1.800V4.300c0-1 .8-1.800 1.800-1.800z", "", "M21.500 6v12.500c0 1.700-1.300 3-3 3H5.500") .replace("</svg>", '<path class="cut stroke" d="m7 10.500 3 3 5.500-6"/></svg>'),
    badge: ui("M12 .8l2.400 1.800 3-.4 1.200 2.800 2.800 1.200-.4 3L22.800 12 21 14.400l.4 3-2.800 1.200-1.200 2.800-3-.4L12 23.200 9.600 21l-3 .4-1.200-2.800-2.800-1.200.4-3L1.200 12 3 9.200l-.4-3 2.800-1.200 1.200-2.800 3 .4z").replace("</svg>", '<circle class="cut" cx="12" cy="12" r="6.600"/><path class="line thin" d="M12 6.500c-3 3-3 8 0 11 3-3 3-8 0-11zM6.500 12h11M7.500 9h9M7.500 15h9"/></svg>'),
    invite: ui("M9 10.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM1.500 20c0-5 3-8 7.500-8 2 0 3.800.6 5 1.700-1.500 1.300-2 2.600-2 4.300 0 .8.100 1.400.3 2zM15.500 3a3.600 3.600 0 0 1 0 7.200 6 6 0 0 0 0-7.200z", "", "M18 13.500v8M14 17.500h8"),
    add: ui("M10 11a4.300 4.300 0 1 0 0-8.600A4.300 4.300 0 0 0 10 11zM2 20.500c0-5 3-8 8-8 1.600 0 3 .3 4.200 1-1.500 1.200-2.200 2.700-2.200 4.500 0 .9.100 1.700.4 2.500z", "", "M18 13.500v8M14 17.500h8"),
    thread: ui("", "", "M5 12.500 12.500 5M6.500 17 17 6.500M9.500 19.500 20 9M14.500 20 20.500 14M3.500 14l7 7M12 3.500l9 8.500").replaceAll("line", "line fatline"),
    mute: ui("M12 2.500c3.700 0 6 2.800 6 6.500v4.500l2.500 4H3.500l2.500-4V9c0-3.700 2.300-6.500 6-6.500zM9.500 19h5c-.2 1.500-1.200 2.500-2.500 2.500S9.700 20.500 9.500 19z").replace("</svg>", '<path class="cut stroke" d="M20.500 2 2.500 20"/><path class="line" d="M22 3.500 3.500 22"/></svg>'),
    pin: ui("M14.500 2 22 9.500l-1.800 1.300-1.700-.3-3.300 3.500.3 4.500-1.500 1.500-4.500-4.500L3.500 21 3 20.500l5.500-6L4 10l1.500-1.500 4.500.3L13.500 5.500l-.3-1.700z"),
    people: ui("M14 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM21.500 20.500c0-5.500-2.500-9-7.500-9-1 0-2 .2-2.800.5 2.300 1.700 3.500 4.700 3.500 8.500zM7.500 12.500a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20.500c0-4 2-6.500 5.500-6.500s5.500 2.500 5.500 6.500z"),
    search: ui("", "", "M10.500 17.500a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15.800 15.800l5 5"),
    inbox: ui("M5 2.500h14A2.500 2.500 0 0 1 21.500 5v14a2.500 2.500 0 0 1-2.500 2.500H5A2.500 2.500 0 0 1 2.500 19V5A2.500 2.500 0 0 1 5 2.500z", "M5 5h14v8.500h-3.500c-.8 0-1 .5-1.300 1.200-.8 2.200-3.600 2.200-4.400 0-.3-.7-.5-1.200-1.300-1.200H5z"),
    help: ui("M12 1.500a10.500 10.500 0 1 0 0 21 10.500 10.500 0 0 0 0-21z").replace("</svg>", '<path class="cut stroke" d="M9 9.300c0-3.800 6-3.800 6 0 0 2.200-3 2.200-3 4.700M12 17.200v.400"/></svg>'),
    down: ui("", "", "M12 3v11M7 9.800l5 5 5-5M3.500 20h17"),
    plus: ui("", "", "M12 3.500v17M3.500 12h17"), chevron: ui("", "", "M5 8.500l7 7 7-7"),
    gift: ui("M2.500 7h19v4.500h-19zM4 13h7.200v9H5.500A1.500 1.500 0 0 1 4 20.500zM12.800 13H20v7.500a1.500 1.500 0 0 1-1.500 1.500h-5.700z", "", "M12 7C9.500 7 6.500 6 6.500 4.200c0-2.600 4.500-2.200 5.500 2.600 1-4.800 5.500-5.200 5.500-2.600C17.500 6 14.500 7 12 7z"),
    gif: ui("M5 2.500h14A2.500 2.500 0 0 1 21.500 5v14a2.500 2.500 0 0 1-2.500 2.500H5A2.500 2.500 0 0 1 2.500 19V5A2.500 2.500 0 0 1 5 2.500z").replace("</svg>", '<path class="cut stroke thin" d="M9.800 10.300c-1.200-1.800-4.300-1.300-4.300 1.700s3.100 3.500 4.300 1.700V12H8M13 9v6M19 9.200h-3.200V15M15.800 12h2.700"/></svg>'),
    sticker: ui("M5 2.500h14A2.500 2.500 0 0 1 21.500 5v8h-5a3.500 3.500 0 0 0-3.500 3.500v5H5A2.500 2.500 0 0 1 2.500 19V5A2.500 2.500 0 0 1 5 2.500zM21 14.700 14.700 21v-4.500c0-1 .8-1.800 1.800-1.800z").replace("</svg>", '<path class="cut stroke" d="M7.500 8v.4M16.500 8v.4M7.500 12c1.500 3 7 3 9 0"/></svg>'),
    smile: ui("M12 1.800a10.200 10.200 0 1 0 0 20.400 10.200 10.200 0 0 0 0-20.400z").replace("</svg>", '<path class="cut stroke" d="M8.200 9v.5M15.800 9v.5M7 13.500c2 4 8 4 10 0"/></svg>'),
    apps: ui("M3.500 2.500h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1zM17.500 2 22.500 10.500h-10zM6.500 13.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.500 12.500l1.500 3.500 3.500 1.500-3.500 1.500-1.500 3.500-1.500-3.500-3.500-1.500 3.500-1.500z"),
  };
  const emo = (code) => `<img class="dc-emo" src="https://assets.xqcupdates.org/xqcupdates/r2/media/mine/discord/${code}.svg" alt="">`;

  // [y of the middle, kind, text, emoji, extra classes]
  const CHANNELS = [
    [98, "lock", `<i class="dc-live">${emo("1f7e2")}</i>Live • xqc`], [143.5, "", "Important", "1f4cc"],
    [172, "rules", "welcome-rules", "1f600"], [206, "megaLock", "announcements..."], [240, "hashLock", "giveaways", "1f389"], [274, "hashLock", "vodfriends"],
    [319, "", "xQc Chat Logs", "1f5e8"], [347, "mega", "xqc-chat-messa...", "", "is-new"], [381.5, "mega", "xqc-instagram-s..."], [415, "mega", "xqc-in-other-ch...", "", "is-new"],
    [449, "megaLock", "streamers-in-chat", "", "is-new"], [483.500, "megaLock", "twitch-emotes", "", "is-new"], [529, "", "Fwends", "1f642"],
    [557.5, "hash", "main", "1f5e3", "dc-general"], [591.5, "hashLock", "stream-chat", "", "is-new"], [626, "hashLock", "boosting-barry", "1f353", "is-new"],
    [660, "hashLock", "minecraft", "1f30d", "is-new dc-minecraft"], [695, "hashLock", "support-advice...", "", "is-new"], [729, "hash", "counting", "", "is-new"], [763, "hash", "xqcm", "1f3b0", "is-new"],
    [808, "", "rp frogs"], [837, "mega", "rp-announceme..."],
  ];
  const channel = ([y, kind, text, emoji, cls = ""]) => kind
    ? `<span class="dc-ch ${cls}" style="top:${y - 15.5}px">${I[kind]}<b>${text}${emoji ? emo(emoji) : ""}</b>${I.add}</span>`
    : `<small style="top:${y - 10}px">${text}${emoji ? emo(emoji) : ""}${I.chevron}</small>`;

  const PEOPLE = {
    mossy: ["#9bd48a", 'url("https://assets.xqcupdates.org/xqcupdates/r2/media/mine/face1.png")'], robin: ["#f0a3c0", 'url("https://assets.xqcupdates.org/xqcupdates/r2/media/mine/face2.png")'], frosty: ["#8fd3ff", 'url("https://assets.xqcupdates.org/xqcupdates/r2/media/mine/face0.png")'],
    tomte: ["#ffcf70", "t4"], kelp: ["#b8a4ff", "t22"], creamcow: ["#e9e9ee", "t8"],
  };
  const avatar = (who) => {
    const [, art] = PEOPLE[who];
    return art[0] === "t" ? `<i class="dc-av" style="background:url(https://assets.xqcupdates.org/xqcupdates/r2/media/mine/vanilla/blocks.png) -${art.slice(1) * 40}px 0 / 1080px 40px"></i>` : `<i class="dc-av" style='background:${art} 0 0 / 40px'></i>`;
  };
  const BOT = '<i class="dc-av dc-bot"></i>';
  const says = (who, at, lines, cls = "") => `<div class="dc-message ${cls}">${avatar(who)}<div><b style="color:${PEOPLE[who][0]}">${who}</b><small>${at}</small>${lines.map((l) => `<p>${l}</p>`).join("")}</div></div>`;
  const dots = '<span class="dc-dots"><u></u><u></u><u></u></span>';
  const react = (emoji, n) => `<span class="dc-react">${emo(emoji)} ${n}</span>`;
  const MAIN = `main${emo("1f5e3")}`, MINE = `minecraft${emo("1f30d")}`;
  const builtIn = (name, text) => `<div class="dc-option"><i class="dc-av dc-built">/</i><div><b>${name}</b><p>${text}</p></div><span>Built-In</span></div>`;

  const discord = `
    <div class="pc-window dc-window">
      <div class="dc-titlebar"><span class="dc-title"><i class="dc-globe">${emo("1f30d")}</i>xQcUpdates</span>
        <i style="left:1390px">${I.inbox}</i><i style="left:1426px">${I.help}</i><i style="left:1462px;color:#3ba55d">${I.down}</i><hr>
        <i style="left:1514px"><svg viewBox="0 0 12 12"><path d="M1 6h10"/></svg></i><i style="left:1550px"><svg viewBox="0 0 12 12"><path d="M1.500 1.500h9v9h-9z"/></svg></i><i style="left:1587px"><svg viewBox="0 0 12 12"><path d="m1 1 10 10M11 1 1 11"/></svg></i></div>
      <div class="dc-side">
        <div class="dc-server">${I.badge}<b>xQcUpda...</b>${I.chevron}${I.invite}</div>
        <div class="dc-channels">${CHANNELS.map(channel).join("")}<i class="dc-scroll"></i></div>
      </div>
      <div class="dc-main">
        <div class="dc-top">${I.hash}
          <span class="dc-name-a"><b>${MAIN}</b><em class="dc-dot"></em>Discoverable<hr>A main chatroom for any discussion.</span>
          <span class="dc-name-b"><b>${MINE}</b></span>
          <i style="left:1206px">${I.thread}</i><i style="left:1246px">${I.mute}</i><i style="left:1286px">${I.pin}</i><i style="left:1325px">${I.people}</i>
          <em class="dc-search">Search xQcUpdates${I.search}</em></div>
        <div class="dc-feed dc-feed-a">
          ${says("creamcow", "05:48", [`ok that clip was actually insane ${emo("1f480")}`])}
          ${says("robin", "05:52", ["did he really fall in lava with full diamond", "i cannot"])}
          ${says("kelp", "05:53", ["rip", react("1f62d", 4)])}
          ${says("mossy", "06:01", ["who’s getting on the christmas server tonight?"], "dc-hover")}
          ${says("creamcow", "06:02", ["me after dinner"])}
        </div>
        <div class="dc-feed dc-feed-b">
          ${says("tomte", "05:40", [`finished the roof on the big cabin ${emo("1f3e0")}`, "come see it, it’s right next to spawn", react("1f525", 6) + react("1f384", 3)])}
          ${says("robin", "05:58", ["it kicked me with a code the first time, is that normal?"])}
          ${says("mossy", "05:59", ["yep, put it in <code>/link</code> here and join again"])}
          ${says("robin", "06:03", ["oh nice that worked ty"])}
          <div class="dc-message dc-reply"><div class="dc-used">${avatar("frosty")}<b>frosty</b> used <em>/link</em></div>${BOT}<div><b>xQcUpdates Minecraft</b><em class="dc-tag">APP</em><small>06:07</small><p class="dc-think">${dots} xQcUpdates Minecraft is thinking...</p><p class="dc-done">Successfully linked your account!</p></div></div>
          ${says("mossy", "06:07", [`welcome!! meet us at the tree ${emo("1f384")}`], "dc-late")}
        </div>
        <div class="dc-picker">
          <div class="dc-all"><small>Built-In</small>${builtIn("/gif", "Search Animated GIFs on the Web")}${builtIn("/shrug", "Appends ¯\\_(ツ)_/¯ to your message.")}${builtIn("/nick", "Change your nickname on this server.")}</div>
          <small>Commands matching <span class="dc-match">/link</span></small>
          <div class="dc-option dc-link">${BOT}<div><b>/link</b> <code>code</code><p>Links your Discord account with your Minecraft account using a code from the in-game /link command</p></div><span>xQcUpdates Minecraft</span></div>
        </div>
        <div class="dc-help"><b>code</b>The code provided in-game to link your Minecraft account</div>
        <div class="dc-box">
          <span class="dc-plus">${I.plus}</span><span class="dc-who">${BOT}</span>
          <div class="dc-input">
            <span class="dc-placeholder"><span class="dc-name-c">Message #${MAIN}</span><span class="dc-name-d">Message #${MINE}</span></span>
            <span class="dc-typing"><span class="dc-slash">/link</span><i class="pc-caret"></i></span>
            <span class="dc-command"><b>/link</b><span class="dc-field"><span>code</span><span class="dc-code">1234</span><i class="pc-caret"></i></span></span>
          </div>
          <i>${I.gift}</i><i>${I.gif}</i><i>${I.sticker}</i><i>${I.smile}</i><i>${I.apps}</i>
        </div>
        <div class="dc-status">${dots}<span><b>mossy</b> is typing...</span></div>
      </div>
    </div>`;

  /* ---------- Scene: link your Discord ---------- */

  const button = (text, cls = "") => `<b class="mc-button ${cls}">${text}</b>`;
  const linkScene = {
    title: "Linking your account, start to finish",
    chapters: [
      ["code", "Your first join fails. That’s normal. Note the code."],
      ["discord", "Open #minecraft in Discord."],
      ["command", "Type /link and pick the one from xQcUpdates Minecraft."],
      ["enter", "Enter your code and press Enter."],
      ["rejoin", "Back in Minecraft, join again."],
    ],
    html: desktop(`
      <div class="pc-window mc-window">
        <div class="pc-title"><i class="pc-mc-icon"></i>Minecraft 1.21.11 - Multiplayer<span>&#8211;&emsp;&#9633;&emsp;&#10005;</span></div>
        <div class="mc-screen mc-blur mc-connecting"><p><span class="mc-c1">Connecting to the server...</span><span class="mc-c2">Logging in...</span></p>${button("Cancel")}</div>
        <div class="mc-screen mc-blur mc-failed">
          <p>Failed to connect to the server</p>
          <div class="mc-red">You must link your Discord account before you can join this server.<br>To link your Minecraft account to Discord, type:<br><em>/link <span class="mc-code">1234</span></em><br>in this server’s Discord server:<br><em>https://discord.gg/xqcupdates</em></div>
          ${button("Back to Server List", "mc-back")}
        </div>
        <div class="mc-screen mc-blur mc-list">
          <p>Play Multiplayer</p>
          <div class="mc-servers"><div class="mc-server"><i></i><div><b>xQcUpdates</b><small>Christmas Minecwaft!</small></div><span class="mc-ping"><small>14<u>/</u>100</small><s></s></span></div><div class="mc-scan">Scanning for games on your local network<br><u>O o o</u></div></div>
          <div class="mc-buttons">${button("Join Server", "mc-join is-off")}${button("Direct Connection")}${button("Add Server")}</div>
          <div class="mc-buttons is-four">${button("Edit", "is-off")}${button("Delete", "is-off")}${button("Refresh")}${button("Back")}</div>
        </div>
        <div class="mc-screen mc-blur mc-joining"><p>Joining world...</p></div>
      </div>
      ${discord}`, ["Enter"]),
    play(d) {
      const tl = d.tl, $ = (q) => d.stage.querySelectorAll(q);
      tl.set($(".hand, .beam"), { opacity: 0 });
      tl.set($(".dc-all, .dc-late, .dc-done, .dc-reply, .dc-feed-b, .mc-c2"), { display: "none" });
      d.show(".mc-window, .mc-connecting, .pc-cursor, .dc-name-a, .dc-name-c, .dc-placeholder");

      d.chapter("code").hold(.8).set(".mc-c1", { display: "none" }).set(".mc-c2", { display: "inline" }).hold(.7);
      d.hide(".mc-connecting").show(".mc-failed").idle(.9);
      d.move(".mc-code", 4.4, 1.2).look(480, 262, 1.32, "<0.12").idle(.8);
      tl.to(d.$(".mc-code"), { outlineColor: "#ffda91", duration: .2 });
      d.idle(1.7).wide();

      d.chapter("discord").move(".pc-app-discord", .5, .55).set(".pc-app-discord", { "--over": 1 }).click(".pc-app-discord", .5, .55);
      d.open(".dc-window").set(".pc-app-discord", { "--over": 1, "--on": 1 }).set(".pc-app-minecraft", { "--on": 0, "--over": 0 }).hide(".pc-badge").idle(.6);
      d.move(".dc-minecraft", .5, .5, 1.6).set(".dc-minecraft", { "--row": "#141415" }).hold(.25);
      d.click(".dc-minecraft", .52, .52).hide(".dc-name-a, .dc-name-c").show(".dc-name-b, .dc-name-d");
      d.set(".dc-general", { "--row": "transparent", "--ink": "#818188", "--add": 0 }).set(".dc-minecraft", { "--new": 0, "--row": "#212123", "--add": 1 });
      d.set(".dc-feed-a", { display: "none" }).set(".dc-feed-b", { display: "block" }).idle(.7);

      d.chapter("command").click(".dc-placeholder", .16, .5, 1.95).hide(".dc-placeholder").show(".dc-typing").hold(.5);
      d.type(".dc-slash", { on: {
        0: () => { d.show(".dc-picker").set(".dc-all", { display: "block" }).set(".dc-match", { textContent: "/" }).hold(.6); },
        1: () => d.set(".dc-all", { display: "none" }).set(".dc-match", { textContent: "/l" }),
        2: () => d.set(".dc-match", { textContent: "/li" }), 3: () => d.set(".dc-match", { textContent: "/lin" }), 4: () => d.set(".dc-match", { textContent: "/link" }),
      } }).idle(.5);
      d.move(".dc-link", .2, .6).set(".dc-link", { backgroundColor: "#1d1d20" }).idle(.5);
      d.click(".dc-link", .19, .55).hide(".dc-picker, .dc-typing, .dc-plus").show(".dc-command, .dc-help, .dc-who").set(".dc-box", { borderTopLeftRadius: 0, borderTopRightRadius: 0 }).move(".dc-input", .36, .62).hold(.35); // out of the way of the text

      d.chapter("enter").type(".dc-code", { slip: "4", slipAt: 2 }).hold(.6).key("Enter");
      d.hide(".dc-command, .dc-help, .dc-who").show(".dc-placeholder, .dc-plus").set(".dc-box", { borderTopLeftRadius: 8, borderTopRightRadius: 8 }).set(".dc-reply", { display: "flex" });
      // The bot thinks, answers, and only then does somebody in the channel react.
      const sent = tl.duration();
      tl.to($(".dc-think .dc-dots u"), { keyframes: { opacity: [.3, 1, .3, 1, .3, 1, .3] }, duration: 1.5, stagger: .14 }, sent);
      tl.set($(".dc-think"), { display: "none" }, sent + 1.5).set($(".dc-done"), { display: "block" }, sent + 1.5);
      tl.set($(".dc-status"), { autoAlpha: 1 }, sent + 2.1).set($(".dc-status"), { autoAlpha: 0 }, sent + 3.9);
      tl.to($(".dc-status .dc-dots u"), { keyframes: { opacity: [.3, 1, .3, 1, .3, 1, .3] }, duration: 1.5, stagger: .14 }, sent + 2.1);
      tl.set($(".dc-late"), { display: "flex" }, sent + 3.9);
      tl.to({}, { duration: .01 }, sent + 3.9);
      d.idle(1).wide();

      d.chapter("rejoin").click(".pc-app-minecraft", .5, .55).hide(".dc-window").set(".pc-app-discord", { "--on": 0, "--over": 0 }).set(".pc-app-minecraft", { "--on": 1, "--over": 1 }).idle(.35);
      d.click(".mc-back").hide(".mc-failed").show(".mc-list").idle(.5);
      d.click(".mc-server", .4).set(".mc-server", { outlineColor: "#808080", backgroundColor: "#000" }).set(".mc-join", { className: "mc-button mc-join" }).hold(.2);
      d.move(".mc-join", .55, .6).set(".mc-join", { className: "mc-button mc-join is-over" }).hold(.1).click(".mc-join", .56, .6);
      d.hide(".mc-list").show(".mc-joining").hold(1.6);
    },
  };

  /* ---------- Player ---------- */

  function mount(host, scene) {
    host.innerHTML = `
      <div class="scene-screen"><div class="scene-stage" aria-hidden="true" inert>${scene.html.replaceAll("<img ", '<img loading="lazy" ')}</div></div>
      <div class="scene-side" data-no-mine>
        <h3>${scene.title}</h3>
        <ol class="scene-chapters">${scene.chapters.map(([id, text]) => `<li><button type="button" data-go="${id}">${text}</button></li>`).join("")}</ol>
        <div class="scene-bar">
          <button type="button" class="scene-play">Play</button>
          <button type="button" class="scene-replay">Replay</button>
          <input type="range" min="0" max="1000" value="0" aria-label="Scene position">
        </div>
      </div>`;
    const screen = host.querySelector(".scene-screen"), stage = host.querySelector(".scene-stage");
    const play = host.querySelector(".scene-play"), range = host.querySelector("input");
    const buttons = [...host.querySelectorAll("[data-go]")];

    const fit = () => { stage.style.scale = screen.clientWidth / W; };
    new ResizeObserver(fit).observe(screen);
    fit();

    const tl = gsap.timeline({ paused: true, onUpdate: sync, onComplete: sync });
    scene.play(new Director(stage, tl));
    const starts = scene.chapters.map(([id]) => tl.labels[id]);

    let wanted = !reduce.matches; // what the visitor wants, apart from being off screen
    let visible = false, shown = -1;

    function sync() {
      const p = Math.round(tl.progress() * 1000);
      range.value = p;
      range.style.setProperty("--control-value", p);
      const now = starts.findLastIndex((at) => tl.time() >= at - .001);
      const running = !tl.paused() && tl.progress() < 1;
      play.textContent = running ? "Pause" : "Play";
      if (now !== shown) {
        shown = now;
        buttons.forEach((b, i) => { if (i === now) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
        range.setAttribute("aria-valuetext", `Step ${now + 1} of ${starts.length}: ${scene.chapters[now]?.[1] ?? ""}`);
      }
    }
    function run() { if (tl.progress() === 1) tl.restart(); else tl.play(); sync(); }
    function halt() { tl.pause(); sync(); }

    play.addEventListener("click", () => {
      const running = !tl.paused() && tl.progress() < 1;
      wanted = !running;
      if (running) halt(); else run();
    });
    host.querySelector(".scene-replay").addEventListener("click", () => { wanted = true; tl.restart(); sync(); });
    range.addEventListener("input", () => { wanted = false; tl.pause().progress(range.value / 1000); sync(); });
    buttons.forEach((b, i) => b.addEventListener("click", () => {
      // Reduced motion: jump to the end of the chapter as a still picture.
      if (reduce.matches) { tl.pause().time((starts[i + 1] ?? tl.duration()) - .02); wanted = false; }
      else { tl.time(starts[i]).play(); wanted = true; }
      sync();
    }));

    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .6;
      if (visible && wanted && tl.progress() < 1) tl.play();
      else if (!visible) tl.pause();
      sync();
    }, { threshold: [0, .6] }).observe(screen);

    tl.timeScale(1.1).time(.01); // show the opening picture instead of an empty desktop
    if (reduce.matches) tl.progress(1).pause();
    sync();
    host.scene = tl;
  }

  const SCENES = { link: linkScene };
  async function start() {
    // Positions are measured once, so the letters have to be there first.
    await Promise.all(['16px "Mine"', ...[400, 500, 600, 700].map((w) => `${w} 16px "Chat"`)].map((f) => document.fonts.load(f))).catch(() => {});
    for (const host of document.querySelectorAll("[data-scene]")) {
      const scene = SCENES[host.dataset.scene];
      if (scene) mount(host, scene);
    }
  }
  start();
})();
