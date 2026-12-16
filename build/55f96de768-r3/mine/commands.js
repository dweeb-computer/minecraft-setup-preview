/* The player guide. Each topic with commands gets a small game screen that types them into the chat,
   and every command gets a Copy button. In the screen, members of the server act out the command (src/stage.js).
   On each topic, data-you: who types, data-friend: the other player in the examples. On each command:
   data-result: what happens next. data-who: who types it, if not data-you. data-copy: the part worth copying.
   data-key: a key to press instead of a command. */
(() => {
  "use strict";
  const village = window.MineStage; // missing when its file could not load: then the screens only show text
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const make = (tag, className, text = "") => Object.assign(document.createElement(tag), { className, textContent: text });

  /* ---------- Copy ---------- */
  const status = make("div", "");
  status.setAttribute("role", "status");
  status.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)";
  document.body.append(status);

  function addCopy(row) {
    const button = make("button", "command-copy", "Copy");
    let timer;
    button.type = "button";
    button.setAttribute("aria-label", `Copy ${row.code}`);
    button.addEventListener("click", async () => {
      const example = row.copy ?? row.code;
      const text = row.friend ? example.split(row.friend)[0] : example; // stop where a name goes, so the example never ends up in the game
      let said = "Copied";
      try { await navigator.clipboard.writeText(text); } catch { said = "Failed"; }
      button.textContent = said;
      button.classList.toggle("is-copied", said === "Copied");
      status.textContent = said === "Copied" ? `Copied ${text}` : "Couldn’t copy. Type it instead.";
      clearTimeout(timer);
      timer = setTimeout(() => { button.textContent = "Copy"; button.classList.remove("is-copied"); status.textContent = ""; }, 1800);
    });
    row.li.append(button);
  }

  /* ---------- The game screens ---------- */
  const everything = [...document.querySelectorAll(".commands code")].map((code) => code.textContent.match(/^\/\S+/)?.[0]).filter(Boolean);
  const names = [...new Set(everything)].sort();

  function screen(topic) {
    const list = topic.querySelector(".commands");
    const rows = [...list.children].map((li) => ({ li, code: li.querySelector("code, kbd").textContent, copy: li.dataset.copy, result: li.dataset.result, who: li.dataset.who ?? topic.dataset.you, friend: topic.dataset.friend, key: "key" in li.dataset }));
    const box = make("div", "screen"), who = make("div", "screen-who"), says = make("div", "screen-says"), hints = make("ul", "screen-list");
    const bar = make("div", "screen-bar"), typed = make("span", ""), key = make("kbd", "screen-key"), pause = make("button", "screen-pause");
    pause.type = "button";
    for (const el of [who, says, hints, bar, key]) el.setAttribute("aria-hidden", "true");
    bar.append(typed, document.createElement("i"));
    box.append(who, says, hints, bar, key, pause);
    list.before(box);
    village?.add(box, topic.id, rows[0].code);

    let at = 0, run = 0, playing = !still.matches, seen = false, laps = 0;
    const label = () => pause.setAttribute("aria-label", `${playing ? "Pause" : "Play"} the examples`);
    const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });

    function stage(row, quiet) {
      rows.forEach((r) => r.li.classList.toggle("is-on", r === row));
      who.replaceChildren(make("b", "", row.who), row.key ? ` presses ${row.code}` : " typing");
      says.hidden = hints.hidden = true;
      who.hidden = false;
      bar.hidden = row.key;
      key.hidden = !row.key;
      key.textContent = row.key ? row.code : "";
      key.classList.remove("is-down");
      typed.textContent = "";
      if (!still.matches && !quiet) village?.type(box, row.code);
    }
    function finish(row) {
      who.hidden = hints.hidden = bar.hidden = key.hidden = true;
      says.hidden = false;
      says.textContent = row.result;
    }
    // Types one command. A newer run, a pause or leaving the window stops it.
    async function play(row) {
      const mine = ++run, text = row.code;
      stage(row);
      if (still.matches) { typed.textContent = text; finish(row); village?.picture(box, row.code); return false; }
      await wait(row.key ? 900 : 350);
      if (mine !== run) return false;
      key.classList.toggle("is-down", row.key);
      for (let i = 1; !row.key && i <= text.length; i += 1) {
        if (mine !== run) return false;
        typed.textContent = text.slice(0, i);
        const match = text[i - 1] === " " || text.slice(0, i).includes(" ") ? [] : names.filter((n) => n.startsWith(text.slice(0, i))).slice(0, 4);
        hints.hidden = !match.length;
        hints.replaceChildren(...match.map((n) => make("li", "", n)));
        await wait(i === 1 ? 260 : 62);
      }
      await wait(row.key ? 260 : 650);
      if (mine !== run) return false;
      finish(row);
      village?.go(box, row.code);
      await wait(village ? 4200 : 2100);
      if (mine === run && !playing) village?.freeze();
      return mine === run;
    }
    async function cycle() {
      while (playing && seen) {
        if (!await play(rows[at])) return;
        at = (at + 1) % rows.length;
        if (at === 0) { laps += 1; choose(); } // a screen beside this one may want its turn
      }
    }
    function stop() { run += 1; }

    pause.addEventListener("click", () => {
      playing = !playing;
      picked = null;
      label();
      if (playing) cycle(); else { stop(); finish(rows[at]); village?.freeze(); }
    });
    rows.forEach((row, i) => {
      const button = make("button", "command-play"), code = row.li.querySelector("code, kbd");
      button.type = "button";
      code.replaceWith(button);
      button.append(code);
      button.setAttribute("aria-describedby", (row.li.querySelector("p").id = `${topic.id}-${i}`));
      // Picking a command shows that one and stays on it.
      button.addEventListener("click", () => {
        screens.forEach((s) => s.box !== box && s.show(false)); // one stage, so the others wait
        picked = box; seen = true; playing = false; label(); at = i; play(row);
      });
      if (!row.key) addCopy(row);
    });
    label();
    if (!still.matches) stage(rows[0], true);
    if (still.matches) { pause.hidden = true; play(rows[0]); }
    return {
      box,
      get laps() { return laps; },
      show(on) { if (on === seen) return; seen = on; if (on && playing) cycle(); else if (!on) { stop(); if (!playing) finish(rows[at]); village?.leave(box); } },
    };
  }
  let picked = null; // the screen whose command was clicked: it keeps the stage while it is in view
  const screens = [...document.querySelectorAll(".topic")].filter((topic) => topic.querySelector(".commands")).map(screen);

  // Only the screen closest to the middle of the window plays.
  let queued = false;
  function choose() {
    queued = false;
    const middle = innerHeight / 2;
    let best = null, least = Infinity;
    for (const s of screens) {
      const r = s.box.getBoundingClientRect(), off = Math.abs((r.top + r.bottom) / 2 - middle);
      const inView = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
      if (picked === s.box) { if (inView > 60) { best = s; break; } picked = null; }
      if (inView < r.height / 2) continue;
      // Side by side they take turns
      if (off < least - 2 || (off < least + 2 && s.laps < best.laps)) { best = s; least = off; }
    }
    screens.forEach((s) => s.show(s === best && !document.hidden));
  }
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(choose); } };
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);
  document.addEventListener("visibilitychange", choose);
  choose();
})();
