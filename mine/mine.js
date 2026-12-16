/* Makes the page mineable. The real HTML is never changed: holes are drawn on canvases
   laid over it, clipped to the mined cells so everything else stays clickable. */
(() => {
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  if (!window.MineWorld) return;
  const { BLOCKS, TIERS, MAX_DEPTH, World, breakSeconds, canHarvest } = window.MineWorld;

  const B = 48;              // block size in CSS pixels
  const CHUNK = 20;          // rows per canvas
  const HOLD = 200;          // ms before a press on text or a link turns into mining
  const TICK = 1 / 20;
  const DELAY = 6 * TICK;    // Minecraft's pause between two blocks
  const GRAVITY = 0.04 * B * 400;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const SAVE = "xqc-mine-v1";

  const ITEMS = {
    coal: [4, "Coal"], raw_iron: [5, "Raw Iron"], raw_gold: [6, "Raw Gold"],
    redstone: [7, "Redstone Dust"], lapis: [8, "Lapis Lazuli"], emerald: [9, "Emerald"],
    diamond: [10, "Diamond"], snowball: [11, "Snowball"], cookie: [12, "Cookie"],
    disc: [13, "Campfire Mix"],
    dirt: ["b2", "Dirt"], cobble: ["b4", "Cobblestone"], cobbled_deepslate: ["b7", "Cobbled Deepslate"],
  };
  const HOTBAR = ["cobble", "coal", "raw_iron", "redstone", "lapis", "raw_gold", "emerald", "diamond"];

  // Guaranteed finds beside each tutorial step: [selector, x, y inside it (0-1), blocks to place in a row].
  const FINDS = [
    [".pack-prism", .5, .5, ["coal", "coal"]],
    [".pack-modrinth", .5, .5, ["iron", "iron"]],
    [".pack-curseforge", .5, .5, ["iron", "iron", "iron"]],
    [".step.install .step-visual", .5, .5, ["iron", "iron"]],
    [".step.connect .step-visual", .5, .5, ["diamond", "diamond", "diamond"]],
    [".step.link .step-visual", .5, .5, ["redstone", "redstone"]],
    [".linking .scene", .06, .97, ["gold", "gold"]],
    [".linking .scene", .94, .97, ["emerald", "present"]],
    [".voice-tip", .6, .5, ["diamond", "lapis"]],
  ];

  // Advancements earned by breaking a particular piece of the page.
  const PLACES = [
    [".christmas-pixel", "minecwaft"],
    [".pack", "unzipped"],
    ["#connect", "normal"],
    [".voice-keys", "hear"],
  ];
  const ADVANCEMENTS = {
    stone_age: ["Stone Age", "b4"],
    upgrade: ["Getting an Upgrade", 1],
    iron_pick: ["Isn't It Iron Pick", 2],
    diamonds: ["Diamonds!", 10],
    minecwaft: ["Broke the Brand", "b1"],
    unzipped: ["Unzipped It Anyway", "b23"],
    normal: ["That's Normal", "b3"],
    hear: ["Can You Hear Me?", 13],
    present: ["Santa Was Here", "b23"],
    back: ["/back", "b6", true],
  };

  /* ---------- Saved progress ---------- */

  const page = location.pathname.split("/").pop() || "index.html";
  const state = {
    seed: (Math.random() * 1e9) | 0, tier: 0, items: {}, xp: 0, done: [],
    mining: true, holes: {},
  };
  // A save can be damaged or edited, so keep only what the game itself could have written.
  const whole = (value, max) => (Number.isInteger(value) && value > 0 ? Math.min(value, max) : 0);
  function readSave() {
    const saved = JSON.parse(localStorage.getItem(SAVE));
    if (!saved) return;
    state.seed = whole(saved.seed, 1e9) || state.seed;
    state.tier = whole(saved.tier, TIERS.length - 1);
    state.xp = whole(saved.xp, 1e6);
    state.mining = saved.mining !== false;
    for (const id of Object.keys(ITEMS)) state.items[id] = whole(saved.items?.[id], 1e6);
    if (Array.isArray(saved.done)) state.done = Object.keys(ADVANCEMENTS).filter((id) => saved.done.includes(id));
    const { size, cells } = saved.holes?.[page] ?? {};
    if (Array.isArray(cells)) {
      const good = cells.filter((cell) => Array.isArray(cell) && /^\d{1,5},\d{1,5}$/.test(cell[0]) && whole(cell[1], MAX_DEPTH) === cell[1]);
      state.holes[page] = { size, cells: good };
    }
  }
  try { readSave(); } catch { /* start fresh */ }
  let saveTimer;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 400);
  }
  function saveNow() {
    clearTimeout(saveTimer);
    if (world) state.holes[page] = { size: sizeKey(), cells: [...dug] };
    try { localStorage.setItem(SAVE, JSON.stringify(state)); } catch { /* private mode: play on without saving */ }
  }
  addEventListener("pagehide", saveNow);

  /* ---------- Textures ---------- */

  const MEDIA = "https://assets.xqcupdates.org/xqcupdates/r2/media/mine/";
  const load = (file) => new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous"; // drawn on a canvas, and served from another domain
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = MEDIA + file;
  });
  let blocksImg, itemsImg, crackImg, dustImg;

  /* ---------- Layout ---------- */

  let world, cols = 0, rows = 0, width = 0, height = 0, dpr = 1;
  let solids = [];           // rects of page content, in document pixels
  const dug = new Map();     // "x,y" -> layer now showing
  const key = (x, y) => `${x},${y}`;
  const sizeKey = () => `${state.seed}:${cols}x${rows}`;
  const depthAt = (x, y) => dug.get(key(x, y)) || 0;

  const make = (tag, className, parent) => {
    const el = document.createElement(tag);
    el.className = className;
    parent?.append(el);
    return el;
  };
  const strata = make("div", "mine-strata");
  const holes = make("div", "mine-holes");
  // With the 3D opening, the cliff is dark and the mouse carries a torch.
  const dusk = document.body.classList.contains("has-world") ? make("div", "mine-dark") : null;
  const overlay = make("canvas", "mine-overlay");
  for (const el of [strata, holes, overlay]) el.setAttribute("aria-hidden", "true");
  const octx = overlay.getContext("2d");
  let chunks = [];

  function docRect(el) {
    const r = el.getBoundingClientRect();
    return { left: r.left + scrollX, top: r.top + scrollY, right: r.right + scrollX, bottom: r.bottom + scrollY, width: r.width, height: r.height };
  }
  const inside = (r, x, y) => x >= r.left && x < r.right && y >= r.top && y < r.bottom;
  const isWall = (x, y) => {
    const cx = (x + .5) * B, cy = (y + .5) * B;
    return !solids.some((r) => inside(r, cx, cy));
  };

  function layout(restoreSaved) {
    width = document.documentElement.clientWidth;
    height = document.body.offsetHeight;
    dpr = devicePixelRatio || 1;
    cols = Math.ceil(width / B);
    rows = Math.ceil(height / B);
    solids = [...document.querySelectorAll(".site-header, .hero, .hero-world, .player-hero, main > .shell, footer")].map(docRect);
    const deep = document.querySelector(".hero-world"), hero = document.querySelector(".hero, .player-hero");
    // Under the 3D opening the page is already deep in the rock, so its surface sits well above.
    const surface = deep ? Math.round(docRect(deep).bottom / B) - 16 : hero ? Math.ceil(docRect(hero).bottom / B - .5) : 2;
    world = new World({ seed: state.seed, surface, rows });

    for (const [selector, fx, fy, blocks] of FINDS) {
      const el = document.querySelector(selector);
      if (!el) continue;
      const r = docRect(el);
      const x = Math.floor((r.left + r.width * fx) / B) - (blocks.length >> 1);
      const y = Math.floor((r.top + r.height * fy) / B);
      blocks.forEach((name, i) => world.force(x + i, y, 1, name));
    }
    placeHint();

    dug.clear();
    const saved = state.holes[page];
    if (restoreSaved && saved?.size === sizeKey()) for (const [k, d] of saved.cells) dug.set(k, d);

    drawStrata();
    holes.replaceChildren();
    chunks = [];
    for (let c = 0; c * CHUNK < rows; c += 1) drawChunk(c);
    sizeOverlay();
    measureHero();
    updateDepth();
  }

  function sizeOverlay() {
    overlay.width = Math.round(innerWidth * dpr);
    overlay.height = Math.round(innerHeight * dpr);
  }

  function newCanvas(parent, top, h) {
    const canvas = make("canvas", "", parent);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.cssText = `top:${top}px;width:${width}px;height:${h}px`;
    const ctx = canvas.getContext("2d");
    ctx.scale(canvas.width / width, canvas.height / h);
    ctx.imageSmoothingEnabled = false;
    return { canvas, ctx, top };
  }

  /* ---------- The cliff on both sides of the page ---------- */

  function drawStrata() {
    strata.replaceChildren();
    for (let first = 0; first < rows; first += CHUNK) {
      const top = first * B;
      // One pixel per texture pixel, enlarged by CSS: the same picture in a ninth of the memory
      const canvas = make("canvas", "", strata), count = Math.min(CHUNK, rows - first);
      canvas.width = cols * 16; canvas.height = count * 16;
      canvas.style.cssText = `top:${top}px;width:${cols * B}px;height:${count * B}px;image-rendering:pixelated`;
      const ctx = canvas.getContext("2d");
      for (let y = first; y < Math.min(rows, first + CHUNK); y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const px = x * 16, py = (y - first) * 16;
          sprite(ctx, world.at(x, y, 0), px, py, 16, 16);
          const dark = Math.min(.42, Math.max(0, (60 - world.yAt(y)) / 124 * (dusk ? .34 : .42)));
          ctx.fillStyle = `rgb(4 7 14 / ${dark})`;
          ctx.fillRect(px, py, 16, 16);
        }
      }
    }
  }

  function sprite(ctx, name, x, y, w = B, h = B) {
    const index = name === "cave" ? BLOCKS.deepslate[0] : BLOCKS[name][0];
    ctx.drawImage(blocksImg, index * 16, 0, 16, 16, x, y, w, h);
  }

  /* ---------- Holes ---------- */

  function drawChunk(c) {
    const cells = [];
    for (let y = c * CHUNK; y < (c + 1) * CHUNK; y += 1) {
      for (let x = 0; x < cols; x += 1) if (depthAt(x, y)) cells.push([x, y]);
    }
    if (!chunks[c]) {
      if (!cells.length) return;
      const top = c * CHUNK * B;
      chunks[c] = newCanvas(holes, top, Math.min(CHUNK * B, height - top));
    }
    for (const [x, y] of cells) drawHole(chunks[c], x, y);
    clipChunk(c, cells);
  }

  // The clip keeps un-mined parts of the page visible and clickable.
  function clipChunk(c, cells) {
    const { canvas, top } = chunks[c];
    canvas.style.clipPath = cells.length
      ? `path("${cells.map(([x, y]) => `M${x * B} ${y * B - top}h${B}v${B}h-${B}Z`).join("")}")`
      : "inset(100%)";
  }

  function drawHole({ ctx, top }, x, y) {
    const d = depthAt(x, y);
    const px = x * B, py = y * B - top;
    const name = world.at(x, y, d);
    sprite(ctx, name, px, py);
    const glow = name === "lights";
    const gloom = Math.min(.12, Math.max(0, -world.yAt(y) / 64 * .12));
    ctx.fillStyle = `rgb(3 5 12 / ${glow ? .05 : Math.min(.62, .07 + d * .075 + gloom)})`;
    ctx.fillRect(px, py, B, B);

    // Side walls wherever the neighbour sticks out further than this cell.
    const sides = [
      [x - 1, y, (t) => [px, py, t, B], (t) => [px, 0, px + t * 2.2, 0], .42],
      [x + 1, y, (t) => [px + B - t, py, t, B], (t) => [px + B, 0, px + B - t * 2.2, 0], .3],
      [x, y + 1, (t) => [px, py + B - t, B, t], (t) => [0, py + B, 0, py + B - t * 2.2], .08],
      [x, y - 1, (t) => [px, py, B, t], (t) => [0, py, 0, py + t * 3], .58],
    ];
    for (const [nx, ny, rect, line, dark] of sides) {
      const gap = d - depthAt(nx, ny);
      if (gap <= 0) continue;
      const t = Math.min(13, 4 + gap * 2);
      const r = rect(t);
      const g = ctx.createLinearGradient(...line(t));
      g.addColorStop(0, "rgb(0 0 0 / .55)");
      g.addColorStop(1, "rgb(0 0 0 / 0)");
      ctx.fillStyle = g;
      ctx.fillRect(px, py, B, B);
      if (d === 1 && !isWall(nx, ny)) {
        ctx.fillStyle = "#b9ab8a"; // the thickness of the paper page itself
        ctx.fillRect(...r);
      } else {
        sprite(ctx, world.at(Math.max(0, nx), Math.max(0, ny), Math.max(0, d - 1)), ...r);
      }
      ctx.fillStyle = `rgb(0 0 0 / ${dark})`;
      ctx.fillRect(...r);
    }
  }

  function refresh(x, y) {
    const touched = new Set();
    for (const [nx, ny] of [[x, y], [x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
      const c = Math.floor(ny / CHUNK);
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
      if (nx === x && ny === y) touched.add(c);
      else if (depthAt(nx, ny) && chunks[c]) drawHole(chunks[c], nx, ny);
    }
    for (const c of touched) {
      if (chunks[c] && depthAt(x, y) > 1) drawHole(chunks[c], x, y);
      else drawChunk(c);
    }
  }

  function restore(test) {
    const gone = [...dug.keys()].filter((k) => {
      const [x, y] = k.split(",").map(Number);
      return test(x, y);
    });
    if (!gone.length) return;
    const steps = reduce.matches ? 1 : Math.min(14, gone.length);
    gone.sort(() => Math.random() - .5);
    for (let s = 0; s < steps; s += 1) {
      setTimeout(() => {
        const touched = new Set();
        for (let i = s; i < gone.length; i += steps) {
          dug.delete(gone[i]);
          touched.add(Math.floor(Number(gone[i].split(",")[1]) / CHUNK));
        }
        touched.forEach(drawChunk);
        if (s === steps - 1) { placeHint(); save(); }
      }, s * 45);
    }
  }
  const restoreRect = (r) => restore((x, y) =>
    (x + 1) * B > r.left && x * B < r.right && (y + 1) * B > r.top && y * B < r.bottom);

  /* ---------- HUD ---------- */

  const hud = make("div", "mine-hud");
  hud.innerHTML = `
    <div class="mine-controls" role="group" aria-label="Mining controls">
      <button type="button" data-act="mining" aria-pressed="true"><i class="mine-item" style="--i:0"></i>Mining</button>
      <button type="button" data-act="rebuild">Rebuild</button>
      <button type="button" popovertarget="mine-bag">Bag</button>
      <button type="button" data-act="back" hidden>/back to top</button>
      <span class="mine-depth"></span>
    </div>
    <div class="mine-bar" hidden>
      <p class="mine-action" role="status"></p>
      <div class="mine-xp"><span></span><b></b></div>
      <div class="mine-slots"></div>
    </div>
    <div class="mine-toasts" role="status"></div>
    <div class="mine-bag" id="mine-bag" popover>
      <h2>Your finds</h2>
      <ul class="mine-bag-items"></ul>
      <h2>Advancements</h2>
      <ul class="mine-bag-done"></ul>
    </div>`;
  const $ = (selector) => hud.querySelector(selector);
  const bar = $(".mine-bar"), slots = $(".mine-slots"), actionText = $(".mine-action");

  const iconStyle = (icon) => typeof icon === "string"
    ? `class="mine-item mine-block" style="--i:${icon.slice(1)}"`
    : `class="mine-item" style="--i:${icon}"`;

  slots.innerHTML = `<div class="mine-slot is-held"><i class="mine-item"></i></div>`
    + HOTBAR.map((id) => `<div class="mine-slot" data-item="${id}"></div>`).join("");

  function drawHud(popped) {
    const used = Object.values(state.items).some(Boolean) || state.tier > 0 || state.xp > 0;
    if (used) bar.hidden = false;
    $(".is-held i").style.setProperty("--i", state.tier);
    slots.firstElementChild.title = TIERS[state.tier].label;
    $('[data-act="mining"] i').style.setProperty("--i", state.tier);
    for (const id of HOTBAR) {
      const slot = slots.querySelector(`[data-item="${id}"]`);
      const count = state.items[id] || 0;
      slot.innerHTML = count ? `<i ${iconStyle(ITEMS[id][0])}></i><b>${count > 1 ? count : ""}</b>` : "";
      slot.title = count ? `${ITEMS[id][1]}: ${count}` : "";
      if (id === popped && count && !reduce.matches) {
        slot.firstElementChild.animate([{ scale: ".5 1.6" }, { scale: "1 1" }], { duration: 250, easing: "ease-out" });
      }
    }
    let level = 0, left = state.xp;
    while (left >= 7 + 2 * level) { left -= 7 + 2 * level; level += 1; }
    $(".mine-xp span").style.width = `${left / (7 + 2 * level) * 100}%`;
    $(".mine-xp b").textContent = level || "";
    $('[data-act="back"]').hidden = !state.done.includes("back");

    const owned = Object.keys(ITEMS).filter((id) => state.items[id]);
    $(".mine-bag-items").innerHTML = owned.length
      ? owned.map((id) => `<li><i ${iconStyle(ITEMS[id][0])}></i>${ITEMS[id][1]} <b>${state.items[id]}</b></li>`).join("")
      : "<li>Nothing yet. Hold mouse 1 on any block.</li>";
    $(".mine-bag-done").innerHTML = Object.entries(ADVANCEMENTS).map(([id, [title, icon]]) => {
      const got = state.done.includes(id);
      return `<li${got ? "" : ' class="is-locked"'}><i ${iconStyle(icon)}></i>${got ? title : "Not found yet"}</li>`;
    }).join("");
  }

  let actionTimer;
  function say(text) {
    bar.hidden = false;
    if (actionText.textContent !== text) actionText.textContent = text;
    clearTimeout(actionTimer);
    actionTimer = setTimeout(() => { actionText.textContent = ""; }, 2200);
  }

  const toastQueue = [];
  let toasting = false;
  function earn(id) {
    if (state.done.includes(id)) return;
    state.done.push(id);
    toastQueue.push(id);
    if (!toasting) nextToast();
    drawHud();
    save();
  }
  function nextToast() {
    const id = toastQueue.shift();
    toasting = Boolean(id);
    if (!id) return;
    const [title, icon, challenge] = ADVANCEMENTS[id];
    const toast = make("div", `mine-toast${challenge ? " is-challenge" : ""}`, $(".mine-toasts"));
    toast.innerHTML = `<i ${iconStyle(icon)}></i><div><b>${challenge ? "Challenge Complete!" : "Advancement Made!"}</b><span>${title}</span></div>`;
    setTimeout(() => toast.classList.add("is-out"), toastQueue.length ? 2600 : 5600);
    setTimeout(() => { toast.remove(); nextToast(); }, toastQueue.length ? 3200 : 6200);
  }

  function updateDepth() {
    if (!world) return;
    // While the 3D view covers the whole window, the rock behind it need not be drawn.
    document.documentElement.classList.toggle("hero-fills", heroDepth !== null && scrollY < heroEnd - 2);
    if (heroDepth !== null && scrollY < heroEnd - 4) { $(".mine-depth").textContent = `Y: ${heroDepth}`; return; }
    const row = Math.floor((scrollY + innerHeight * .5) / B);
    // Reaching the end of the scroll means standing on bedrock.
    const end = scrollY + innerHeight >= height - 4;
    $(".mine-depth").textContent = `Y: ${end ? -64 : Math.max(-64, world.yAt(row))}`;
  }

  hud.addEventListener("click", (event) => {
    const act = event.target.closest("button")?.dataset.act;
    if (!act) return;
    if (act === "mining") { state.mining = !state.mining; stop(); }
    if (act === "rebuild") {
      restore(() => true);
    }
    if (act === "back") scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
    showToggles();
    save();
    requestDraw();
  });
  function showToggles() {
    $(`[data-act="mining"]`).setAttribute("aria-pressed", String(state.mining));
    document.documentElement.classList.toggle("mine-off", !state.mining);
  }

  /* ---------- The inviting first block ---------- */

  const hint = make("div", "mine-hint");
  hint.setAttribute("aria-hidden", "true");
  hint.innerHTML = "<i></i><span>Hold mouse 1 to mine</span>";
  let hintCell;
  function placeHint() {
    const hero = document.querySelector(".hero-inner, .player-hero-inner");
    hint.hidden = true;
    hintCell = null;
    if (!hero || !fine.matches || width < 741) return;
    const r = docRect(hero);
    const x = Math.min(cols - 5, Math.floor((r.right + 24) / B));
    const y = Math.floor((r.bottom - 20) / B) - 1;
    hintCell = key(x, y);
    hint.hidden = Boolean(dug.get(hintCell));
    hint.style.cssText = `left:${x * B}px;top:${y * B}px`;
  }

  /* ---------- Mining ---------- */

  const pointer = { x: -1, y: -1, over: null };
  let armed = null;          // a press that may become mining
  let mining = false;
  let target = null;         // { x, y, name, progress, seconds, material }
  let wait = 0, swing = 0, hitClock = 0, dustClock = 0;
  let swallow = false;

  const OFF_LIMITS = ".mine-hud, [data-no-mine], dialog, button, input, .discord-fallback, .hero-world";
  const READABLE = "a, p, h1, h2, h3, li, code, kbd, strong, dt, dd, img";

  function cellUnderPointer() {
    const x = Math.floor((pointer.x + scrollX) / B), y = Math.floor((pointer.y + scrollY) / B);
    return x < 0 || y < 0 || x >= cols || y >= rows ? null : { x, y };
  }
  const blockAt = (x, y) => {
    const d = depthAt(x, y);
    if (d) return world.at(x, y, d);
    if (key(x, y) === hintCell) return "snowgrass";
    return isWall(x, y) ? world.at(x, y, 0) : "page";
  };

  function press(event) {
    if (event.pointerType !== "mouse" || event.button !== 0 || !state.mining || !world) return;
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (event.clientX >= document.documentElement.clientWidth || event.target.closest?.(OFF_LIMITS)) return;
    pointer.x = event.clientX; pointer.y = event.clientY;
    swallow = false;
    const now = !event.target.closest?.(READABLE);
    armed = { x: event.clientX, y: event.clientY, now };
    if (now) start();
    else armed.timer = setTimeout(start, HOLD);
  }
  function start() {
    if (!armed) return;
    mining = true;
    armed.began = performance.now();
    wait = 0; swing = 0; hitClock = 0; dustClock = 0; target = null;
    if (!armed.now) getSelection()?.removeAllRanges();
    document.documentElement.classList.add("is-mining");
    requestDraw();
  }
  function stop() {
    clearTimeout(armed?.timer);
    armed = null;
    mining = false;
    target = null;
    document.documentElement.classList.remove("is-mining");
    requestDraw();
  }

  addEventListener("pointerdown", press, true);
  addEventListener("mousedown", (event) => {
    if (armed?.now && event.button === 0) event.preventDefault(); // blank area: no text selection
  }, true);
  addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    pointer.x = event.clientX; pointer.y = event.clientY; pointer.over = event.target;
    dusk?.style.setProperty("--mx", `${event.clientX}px`);
    dusk?.style.setProperty("--my", `${event.clientY}px`);
    if (armed && !mining && Math.hypot(event.clientX - armed.x, event.clientY - armed.y) > 5) stop(); // selecting text
    requestDraw();
  }, true);
  addEventListener("pointerup", () => {
    // After real mining, the click that follows must not open the link underneath.
    swallow = mining && performance.now() - armed.began > (armed.now ? HOLD : 0);
    if (swallow) setTimeout(() => { swallow = false; }, 60);
    stop();
  }, true);
  addEventListener("click", (event) => {
    if (!swallow) return;
    swallow = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  for (const type of ["dragstart", "selectstart"]) {
    addEventListener(type, (event) => { if (mining) event.preventDefault(); }, true);
  }
  addEventListener("pointercancel", stop, true);
  addEventListener("blur", stop);
  document.documentElement.addEventListener("pointerleave", () => { pointer.x = -1; pointer.over = null; requestDraw(); });

  function mineStep(dt) {
    const cell = cellUnderPointer();
    const blocked = document.elementFromPoint(pointer.x, pointer.y)?.closest(OFF_LIMITS);
    if (!cell || blocked) { target = null; return; }
    if (!target || target.x !== cell.x || target.y !== cell.y) {
      const name = blockAt(cell.x, cell.y);
      target = { ...cell, name, progress: 0, seconds: breakSeconds(name, state.tier), material: name === "page" ? pageMaterial(cell) : null };
      hitClock = 0;
    }
    swing += dt;
    if (wait > 0) { wait -= dt; return; }

    const { name } = target;
    hitClock -= dt;
    if (hitClock <= 0) {
      hitClock += 4 * TICK;
    }
    dustClock -= dt;
    if (dustClock <= 0) {
      dustClock += TICK;
      if (!reduce.matches) dust(target, 1, true);
    }
    if (!canHarvest(name, state.tier)) {
      const need = BLOCKS[name][2];
      say(need > 3 ? "Bedrock. This is as deep as it goes." : `You need ${need === 2 ? "an iron" : "a stone"} pickaxe for this`);
      return;
    }
    target.progress += dt / target.seconds;
    if (target.progress >= 1) breakBlock(target);
  }

  function breakBlock(t) {
    const { x, y, name } = t;
    dust(t, reduce.matches ? 8 : 48, false);

    const before = depthAt(x, y);
    const next = world.solidFrom(x, y, before + 1);
    dug.set(key(x, y), Math.min(next, MAX_DEPTH));
    if (key(x, y) === hintCell) hint.hidden = true;
    refresh(x, y);

    const [, , , drop, min, max, xpMin, xpMax] = BLOCKS[name];
    const cx = (x + .5) * B, cy = (y + .5) * B;
    if (drop === "present") openPresent(cx, cy);
    else if (drop) spawnDrop(drop, min + Math.floor(Math.random() * (max - min + 1)), cx, cy);
    const xp = xpMin + Math.floor(Math.random() * (xpMax - xpMin + 1));
    for (let left = xp; left > 0; left -= 2) spawnOrb(Math.min(2, left), cx, cy);

    if (name === "stone" || name === "deepslate") earn("stone_age");
    if (!before) {
      for (const [selector, id] of PLACES) {
        const hit = [...document.querySelectorAll(selector)].some((el) => inside(docRect(el), cx, cy));
        if (!hit) continue;
        earn(id);
      }
    }
    if (world.at(x, y, depthAt(x, y)) === "bedrock") earn("back");
    if (next > before + 1) say("You broke into a cave");

    target = null;
    wait = t.seconds <= TICK ? 0 : DELAY;
    save();
  }

  function openPresent(x, y) {
    const r = Math.random();
    spawnDrop(r < .45 ? "cookie" : r < .65 ? "disc" : r < .9 ? "emerald" : "diamond", 1, x, y);
    earn("present");
  }

  function collect(id, count) {
    state.items[id] = (state.items[id] || 0) + count;
    if (id === "diamond") earn("diamonds");
    const next = TIERS[state.tier + 1];
    if (next && (state.items[next.cost[0]] || 0) >= next.cost[1]) {
      state.items[next.cost[0]] -= next.cost[1];
      state.tier += 1;
      if (target) { target.seconds = breakSeconds(target.name, state.tier); target.progress = 0; }
      say(`Crafted: ${next.label}`);
      if (state.tier === 1) earn("upgrade");
      if (state.tier === 2) earn("iron_pick");
    }
    drawHud(id);
    save();
  }

  /* ---------- Debris ---------- */

  // What the page is made of at a cell: pictures give picture crumbs, the rest gives its colours.
  function pageMaterial({ x, y }) {
    const found = [];
    for (const [fx, fy] of [[.5, .5], [.25, .25], [.75, .25], [.25, .75], [.75, .75]]) {
      const cx = (x + fx) * B - scrollX, cy = (y + fy) * B - scrollY;
      for (const el of document.elementsFromPoint(cx, cy)) {
        if (el.closest(".mine-hud, .mine-holes, .mine-strata")) continue;
        const ready = el.tagName === "IMG" ? el.complete && el.naturalWidth : el.tagName === "VIDEO" && el.readyState > 1;
        if (ready) {
          const r = el.getBoundingClientRect();
          const w = el.naturalWidth || el.videoWidth, h = el.naturalHeight || el.videoHeight;
          const size = 8 * w / r.width;
          found.push({ img: el, sx: Math.min(w - size, Math.max(0, (cx - r.left) / r.width * w)), sy: Math.min(h - size, Math.max(0, (cy - r.top) / r.height * h)), size });
          break;
        }
        const style = getComputedStyle(el);
        if (el.childElementCount === 0 && el.textContent.trim()) found.push({ color: style.color });
        if (!/, 0\)$|\/ 0\)$|transparent/.test(style.backgroundColor)) { found.push({ color: style.backgroundColor }); break; }
      }
    }
    return found.length ? found : [{ color: "#f0e7d3" }];
  }

  const bits = [];
  function dust({ x, y, name, material, scale = 1 }, count, hit) {
    for (let i = 0; i < count; i += 1) {
      const power = hit ? .2 : 1;
      const ox = hit ? Math.random() : ((i % 4) + .5) / 4;
      const oy = hit ? Math.random() : ((Math.floor(i / 4) % 4) + .5) / 4;
      bits.push({
        x: (x + .5 + (ox - .5) * scale) * B, y: (y + .5 + (oy - .5) * scale) * B,
        vx: ((ox - .5) * 2 + (Math.random() - .5) * .8) * 150 * power,
        vy: ((oy - .5) * 2 + (Math.random() - .5) * .8) * 130 * power - 70 * power,
        size: (.1 + Math.random() * .1) * B * (hit ? .6 : 1) * 1.15 * scale,
        life: Math.min(40, 4 / (.9 * Math.random() + .1) + 4) * TICK,
        from: material ? material[Math.floor(Math.random() * material.length)] : null,
        sx: material ? 0 : BLOCKS[name][0] * 16 + Math.floor(Math.random() * 12),
        sy: Math.floor(Math.random() * 12),
      });
    }
    if (bits.length > 600) bits.splice(0, bits.length - 600);
  }

  /* ---------- Drops ---------- */

  const drops = [];
  function spawnDrop(id, count, x, y) {
    drops.push({ id, count, x, y, floor: y + B * .28, vx: (Math.random() - .5) * 190, vy: -190, age: 0, phase: Math.random() * 6 });
  }
  function spawnOrb(xp, x, y) {
    drops.push({ xp, x, y, floor: y + B * .3, vx: (Math.random() - .5) * 260, vy: -150 - Math.random() * 90, age: 0, phase: Math.random() * 6 });
  }
  function moveDrop(drop, dt) {
    drop.age += dt;
    if (drop.age > .5) {
      // Float to the pickaxe, or to the middle of the screen when the mouse has left.
      const tx = (pointer.x < 0 ? innerWidth / 2 : pointer.x) + scrollX, ty = (pointer.x < 0 ? innerHeight - 40 : pointer.y) + scrollY;
      const dx = tx - drop.x, dy = ty - drop.y, far = Math.hypot(dx, dy);
      drop.speed = Math.min(1900, (drop.speed || 60) + 2600 * dt);
      const step = drop.speed * dt;
      if (far <= step + 6) return true;
      drop.x += dx / far * step;
      drop.y += dy / far * step;
      return false;
    }
    drop.vy += GRAVITY * dt;
    drop.x += drop.vx * dt;
    drop.y += drop.vy * dt;
    if (drop.y > drop.floor) { drop.y = drop.floor; drop.vy = 0; drop.vx *= .6; }
    return false;
  }

  /* ---------- Drawing loop ---------- */

  let frame = 0, last = 0;
  function requestDraw() { if (!frame && world) frame = requestAnimationFrame(draw); }

  function draw(now) {
    frame = 0;
    const dt = Math.min(.05, last ? (now - last) / 1000 : .016);
    if (mining) mineStep(dt);

    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    octx.clearRect(0, 0, innerWidth, innerHeight);
    octx.imageSmoothingEnabled = false;
    octx.translate(-scrollX, -scrollY);

    const cell = state.mining && pointer.x >= 0 && fine.matches ? cellUnderPointer() : null;
    const free = cell && !pointer.over?.closest?.(OFF_LIMITS);
    if (free && (mining || !pointer.over?.closest?.("a"))) {
      const onPage = !mining && blockAt(cell.x, cell.y) === "page";
      octx.lineWidth = Math.max(2.5, innerWidth / 1920 * 2.5);
      octx.strokeStyle = `rgb(0 0 0 / ${onPage ? .16 : .45})`;
      octx.strokeRect(cell.x * B + 1, cell.y * B + 1, B - 2, B - 2);
    }
    if (target?.progress > 0) {
      const stage = Math.min(9, Math.floor(target.progress * 10));
      octx.globalAlpha = .85;
      octx.drawImage(crackImg, stage * 16, 0, 16, 16, target.x * B, target.y * B, B, B);
      octx.globalAlpha = 1;
    }

    for (let i = bits.length - 1; i >= 0; i -= 1) {
      const b = bits[i];
      b.life -= dt;
      if (b.life <= 0) { bits.splice(i, 1); continue; }
      b.vy += GRAVITY * dt;
      const drag = .98 ** (dt * 20);
      b.vx *= drag; b.vy *= drag;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.from?.color) { octx.fillStyle = b.from.color; octx.fillRect(b.x, b.y, b.size, b.size); }
      else if (b.from) octx.drawImage(b.from.img, b.from.sx, b.from.sy, b.from.size, b.from.size, b.x, b.y, b.size, b.size);
      else octx.drawImage(dustImg, b.sx, b.sy, 4, 4, b.x, b.y, b.size, b.size);
    }

    for (let i = drops.length - 1; i >= 0; i -= 1) {
      const drop = drops[i];
      if (moveDrop(drop, dt)) {
        drops.splice(i, 1);
        if (drop.xp) { state.xp += drop.xp; drawHud(); save(); }
        else collect(drop.id, drop.count);
        continue;
      }
      const still = reduce.matches;
      const bob = still ? 0 : Math.sin(drop.age * 2 + drop.phase) * 3;
      if (drop.xp) {
        octx.drawImage(itemsImg, 14 * 16, 0, 16, 16, drop.x - 8, drop.y - 8 + bob, 16, 16);
        continue;
      }
      const icon = ITEMS[drop.id][0];
      const block = typeof icon === "string";
      const size = block ? B * .36 : B * .5;
      const turn = still ? 1 : Math.cos(drop.age * 3 + drop.phase);
      const w = size * Math.max(.18, Math.abs(turn));
      octx.drawImage(block ? blocksImg : itemsImg, (block ? Number(icon.slice(1)) : icon) * 16, 0, 16, 16, drop.x - w / 2, drop.y - size / 2 + bob, w, size);
    }

    // The pickaxe shows while mining and whenever you point at blocks.
    const name = free ? blockAt(cell.x, cell.y) : null;
    if (free && (mining || name !== "page")) {
      const phase = mining && !reduce.matches ? (swing % (4 * TICK)) / (4 * TICK) : 0;
      octx.save();
      octx.translate(pointer.x + scrollX + 34, pointer.y + scrollY + 36);
      octx.rotate(-Math.sin(Math.sqrt(phase) * Math.PI) * 1.05);
      octx.scale(-1, 1);
      octx.drawImage(itemsImg, state.tier * 16, 0, 16, 16, -20, -40, 46, 46);
      octx.restore();
    }

    last = now;
    if (mining || bits.length || drops.length) requestDraw();
    else last = 0;
  }

  /* ---------- The 3D opening plays by the same rules ---------- */

  let heroDepth = null, heroEnd = 0;
  function measureHero() {
    const el = document.querySelector(".hero-world");
    if (el) heroEnd = el.offsetTop + el.offsetHeight - innerHeight;
  }
  const spot = (x, y, name, size) => ({ x: (x + scrollX) / B - .5, y: (y + scrollY) / B - .5, name, material: null, scale: Math.min(1.2, Math.max(.35, size / B)) });
  window.MineGame = {
    on: () => state.mining && fine.matches && Boolean(world),
    earn,
    /** Seconds to break with the current pickaxe, or 0 when it is too weak. */
    seconds(name) {
      if (!canHarvest(name, state.tier)) { say(`You need ${BLOCKS[name][2] === 2 ? "an iron" : BLOCKS[name][2] > 3 ? "more than" : "a stone"} pickaxe for this`); return 0; }
      return breakSeconds(name, state.tier);
    },
    hit(name, x, y, size) { if (!reduce.matches) dust(spot(x, y, name, size), 3, true); requestDraw(); },
    broke(name, x, y, size) {
      dust(spot(x, y, name, size), reduce.matches ? 6 : 40, false);
      const [, , , drop, min, max, xpMin, xpMax] = BLOCKS[name];
      const cx = x + scrollX, cy = y + scrollY;
      if (drop === "present") openPresent(cx, cy);
      else if (drop) spawnDrop(drop, min + Math.floor(Math.random() * (max - min + 1)), cx, cy);
      for (let left = xpMin + Math.floor(Math.random() * (xpMax - xpMin + 1)); left > 0; left -= 2) spawnOrb(Math.min(2, left), cx, cy);
      if (name === "stone" || name === "deepslate") earn("stone_age");
      requestDraw();
    },
    depth(y) {
      const next = Math.round(y);
      if (next === heroDepth) return;
      heroDepth = next;
      measureHero();
      updateDepth();
    },
  };

  /* ---------- Keeping the tutorial reachable ---------- */

  // Keyboard focus and jump links always land on a whole page.
  document.addEventListener("focusin", (event) => {
    if (world && event.target.matches(":focus-visible") && !event.target.closest(".mine-hud")) restoreRect(docRect(event.target));
  });
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    const section = link && link.hash.length > 1 && document.getElementById(link.hash.slice(1));
    if (world && section) restoreRect(docRect(section));
  });

  /* ---------- Headings dug out of the rock ---------- */

  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("is-in"); seen.unobserve(entry.target); }
  }, { rootMargin: "0px 0px -12% 0px" });
  for (const heading of document.querySelectorAll(".big-heading")) { heading.classList.add("dig"); seen.observe(heading); }

  /* ---------- Start ---------- */

  addEventListener("scroll", () => { updateDepth(); requestDraw(); }, { passive: true });

  async function begin() {
    const loaded = document.readyState === "complete" ? null : new Promise((r) => { addEventListener("load", r, { once: true }); });
    const images = await Promise.all([load("vanilla/blocks.png"), load("vanilla/items.png"), load("vanilla/crack.png"), loaded, document.fonts.ready]);
    [blocksImg, itemsImg, crackImg] = images;
    dustImg = document.createElement("canvas");
    dustImg.width = blocksImg.width; dustImg.height = 16;
    const dctx = dustImg.getContext("2d");
    dctx.drawImage(blocksImg, 0, 0);
    dctx.globalCompositeOperation = "source-atop";
    dctx.fillStyle = "rgb(0 0 0 / .3)";
    dctx.fillRect(0, 0, dustImg.width, 16);

    document.documentElement.classList.add("mine-ready");
    document.body.prepend(strata);
    if (dusk) strata.after(dusk);
    document.body.append(holes, hint, overlay, hud);
    showToggles();
    layout(true);
    drawHud();
    const section = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (section) restoreRect(docRect(section));

    let timer;
    new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (document.documentElement.clientWidth === width && document.body.offsetHeight === height && devicePixelRatio === dpr) return;
        layout(true);
      }, 150);
    }).observe(document.body);
    addEventListener("resize", () => { sizeOverlay(); requestDraw(); });
  }
  begin().catch((error) => console.error("Mining could not start:", error));
})();
