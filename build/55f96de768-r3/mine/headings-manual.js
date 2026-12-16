/* Section headings, built from blocks like the XQC UPDATES logo on the opening screen:
   white letters with snow on a black plate, and the second part in small teal letters.
   The real text stays in the page for screen readers and search. */
(() => {
  "use strict";
  const GLYPHS = {
    A: ["011110", "111111", "110011", "111111", "111111", "110011", "110011"],
    C: ["011111", "111111", "110000", "110000", "110000", "111111", "011111"],
    D: ["111110", "111111", "110011", "110011", "110011", "111111", "111110"],
    E: ["111111", "111111", "110000", "111110", "110000", "111111", "111111"],
    G: ["011111", "111111", "110000", "110111", "110011", "111111", "011111"],
    H: ["110011", "110011", "111111", "111111", "110011", "110011", "110011"],
    I: ["11", "11", "11", "11", "11", "11", "11"],
    J: ["000011", "000011", "000011", "000011", "110011", "111111", "011110"],
    K: ["110011", "110111", "111110", "111100", "111110", "110111", "110011"],
    L: ["110000", "110000", "110000", "110000", "110000", "111111", "111111"],
    M: ["1100011", "1110111", "1111111", "1101011", "1100011", "1100011", "1100011"],
    N: ["1100011", "1110011", "1111011", "1111111", "1101111", "1100111", "1100011"],
    O: ["011110", "111111", "110011", "110011", "110011", "111111", "011110"],
    P: ["111110", "111111", "110011", "111111", "111110", "110000", "110000"],
    R: ["111110", "111111", "110011", "111110", "111111", "110011", "110011"],
    S: ["011111", "111111", "110000", "111111", "000011", "111111", "111110"],
    T: ["111111", "111111", "001100", "001100", "001100", "001100", "001100"],
    U: ["110011", "110011", "110011", "110011", "110011", "111111", "011110"],
    W: ["1100011", "1100011", "1100011", "1101011", "1111111", "1110111", "1100011"],
    Y: ["110011", "110011", "111111", "011110", "001100", "001100", "001100"],
    " ": ["000", "000", "000", "000", "000", "000", "000"],
  };
  function cells(text) {
    const on = new Set();
    let x = 0;
    for (const ch of text.toUpperCase()) {
      const rows = GLYPHS[ch] || GLYPHS[" "];
      rows.forEach((row, y) => [...row].forEach((c, i) => { if (c === "1") on.add(`${x + i},${y}`); }));
      x += rows[0].length + 1;
    }
    return { on, width: x - 1, each(fn) { for (const key of on) { const [a, b] = key.split(",").map(Number); fn(a, b); } }, has: (a, b) => on.has(`${a},${b}`) };
  }
  // One word at u device pixels per block, its top left block at ox, oy.
  function draw(ctx, word, ox, oy, u, look) {
    const edge = Math.max(2, Math.round(u * look.edge)), deep = Math.round(u * .55), lip = Math.max(1, Math.round(u * .3));
    const box = (x, y, w, h, color) => { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); };
    word.each((a, b) => box(ox + a * u - edge, oy + b * u - edge, u + edge * 2, u + edge * 2 + deep, "#08090d"));
    word.each((a, b) => box(ox + a * u, oy + b * u + deep, u, u, look.side));
    word.each((a, b) => {
      const x = ox + a * u, y = oy + b * u;
      box(x, y, u, u, (a * 7 + b * 13 + ((a * b) >> 1)) % 5 === 2 ? look.alt : look.face);
      if (!word.has(a, b - 1)) box(x, y - (look.snow ? Math.round(lip * .5) : 0), u, look.snow ? lip + Math.round(lip * .5) : Math.round(lip * .6), look.top);
    });
  }
  const WHITE = { face: "#ebe3e2", alt: "#d8d0d1", side: "#8d8790", top: "#ffffff", snow: true, edge: 1 };
  const TEAL = { face: "#49c8d8", alt: "#49c8d8", side: "#1f7f8d", top: "#8beaf4", snow: false, edge: 1.3 };

  function paint(h2) {
    const [first, second] = [h2.querySelector("span"), h2.querySelector("em")].map((el) => cells(el.textContent.trim()));
    const dpr = devicePixelRatio || 1, room = h2.clientWidth;
    const u = Math.max(3, Math.floor(Math.min(12, room / (first.width + 3), room / (second.width * .54 + 3)) * dpr)), v = Math.max(2, Math.round(u * .52));
    const pad = Math.ceil(u * 1.2), big = first.width * u, small = second.width * v;
    // The small word hangs off the bottom right corner, like UPDATES does.
    const at = Math.max(pad, pad + big - small + Math.round(u * 1.4)), top = pad + Math.round(u * 7.15);
    const canvas = h2.querySelector("canvas") || h2.appendChild(document.createElement("canvas"));
    canvas.setAttribute("aria-hidden", "true");
    canvas.width = Math.max(pad * 2 + big, at + small + pad);
    canvas.height = top + 7 * v + pad + Math.round(u * .4);
    canvas.style.width = `${canvas.width / dpr}px`;
    canvas.style.marginLeft = `${-pad / dpr + u * .9 / dpr}px`;
    const ctx = canvas.getContext("2d");
    draw(ctx, first, pad, pad, u, WHITE);
    draw(ctx, second, at, top, v, TEAL);
  }
  const all = document.querySelectorAll(".big-heading h2, .guide-title");
  const run = () => all.forEach((h2) => { h2.classList.add("is-built"); paint(h2); });
  run();
  let timer;
  addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(run, 120); });
})();
