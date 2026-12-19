/* Hero-only extension to Fibo's createCrew rig. Leave shared.bundle.js and its
   player-guide consumers unchanged. The installer call in hero.bundle.js is
   the only wiring: it receives that same bundle's exported ACTS and sprites.
   The normal crew loop still owns blending, terrain, landing and rendering. */

const NAMES = ["Veamoth", "KcinXavi"];
const ACT = "xqcuDebate";
const LENGTH = 10;
const ANCHORS = {
  wide: [[56.5, 47.0], [60.1, 48.8]],
  tall: [[86.0, 55.6], [82.5, 57.0]],
};

const wave = (time, rate) => Math.sin(time * rate);
const wrap = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle));

export function debatePose(pose, actor, role, phase, tall, still) {
  const [here, there] = role === 0 ? ANCHORS[tall ? "tall" : "wide"] : [...ANCHORS[tall ? "tall" : "wide"]].reverse();
  const [x, z] = here;
  const facing = Math.atan2(there[0] - x, there[1] - z);
  const near = there[0] > x ? "l" : "r";
  const far = near === "l" ? "r" : "l";
  const swing = near === "l" ? -1 : 1;
  const first = phase < 3.15;
  const second = phase >= 3.15 && phase < 6.3;
  const overlap = phase >= 6.3 && phase < 7.8;
  const speaking = overlap || (first && role === 0) || (second && role === 1);
  const accent = still ? 0 : wave(phase, 10);
  const step = still ? 0 : overlap ? 0.12 * wave(phase, 5) : 0;

  // Crew uses actor.face as its local movement axis, not pose.yaw. A local
  // offset keeps its existing "stand" anchor available unchanged when solo.
  const dx = x - actor.x + Math.sin(facing) * step;
  const dz = z - actor.z + Math.cos(facing) * step;
  const c = Math.cos(actor.face), s = Math.sin(actor.face);
  Object.assign(pose, {
    x: dx * c - dz * s, z: dx * s + dz * c,
    yaw: .82 * wrap(facing - actor.face),
    look: 0, hy: .15 * wrap(facing - actor.face),
  });
  if (speaking) {
    // Lean in, point, and chop the air. In the overlap both interject.
    pose.lean = .24 + .10 * accent;
    pose.hx = -.11 + .12 * accent;
    pose.hy += .10 * accent;
    pose.twist = swing * (.16 + .14 * accent);
    pose[near + "x"] = -1.50 - .48 * accent;
    pose[near + "z"] = swing * (.18 + .12 * accent);
    pose[far + "x"] = -.73 + .37 * accent;
    pose[far + "z"] = -swing * .33;
  } else {
    // Crossed arms and a clear "no" head shake, then a fold-and-glare reset.
    pose.rx = pose.lx = -.95;
    pose.rz = .85; pose.lz = -.85;
    pose.lean = -.09;
    pose.hx = -.04;
    pose.hy += still ? .10 * swing : (phase >= 7.8 ? .17 : .58) * wave(phase, 8);
    pose.hz = -.12 * swing;
  }
}

function cueMap(kind, pixelTexture) {
  const canvas = document.createElement("canvas");
  canvas.width = 13; canvas.height = 11;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#331b24";
  ctx.fillRect(0, 1, 13, 7); ctx.fillRect(1, 0, 11, 9); ctx.fillRect(3, 8, 4, 2); ctx.fillRect(3, 10, 2, 1);
  ctx.fillStyle = kind === 0 ? "#fff0bd" : "#e9f3ff";
  ctx.fillRect(1, 1, 11, 7); ctx.fillRect(4, 8, 2, 1);
  ctx.fillStyle = "#772a38";
  if (kind === 0) {
    ctx.fillRect(6, 2, 1, 3); ctx.fillRect(6, 6, 1, 1);
  } else {
    ctx.fillRect(5, 2, 3, 1); ctx.fillRect(7, 3, 1, 1);
    ctx.fillRect(6, 4, 1, 1); ctx.fillRect(6, 6, 1, 1);
  }
  return pixelTexture(canvas);
}

export function attachDebate(crew, { acts, Sprite, SpriteMaterial, pixelTexture, height }) {
  const arrange = crew.arrange.bind(crew), update = crew.update.bind(crew);
  let tall = false, since = null, cues = [];

  crew.arrange = (isTall) => { tall = isTall; arrange(isTall); };
  crew.update = (dt, time, options) => {
    const pair = NAMES.map((name) => crew.people.find((actor) => actor.name === name));
    if (!pair.every((actor) => actor?.landed)) {
      since = null;
      for (const cue of cues) cue.visible = false;
      return update(dt, time, options);
    }
    since ??= time;
    const still = !!options.still;
    const phase = still ? .65 : (Math.max(0, time - since) % LENGTH);
    const previous = acts[ACT];
    const restore = pair.map((actor) => [actor.act, actor.tallAct, actor.glad]);
    acts[ACT] = (pose, _time, actor) => debatePose(pose, actor, NAMES.indexOf(actor.name), phase, tall, still);
    try {
      // Must mask both acting slots and the hover/arrival cheer while debating.
      // Xavi's previous snowball routine pauses: its original partner detects
      // no thrower and falls back to waving, then both original roles restore.
      for (const actor of pair) {
        actor.act = ACT;
        actor.tallAct = undefined;
        actor.glad = 0;
      }
      update(dt, time, {
        ...options,
        poked: pair.includes(options.poked) ? null : options.poked,
        cheered: pair.includes(options.cheered) ? null : options.cheered,
      });
    } finally {
      pair.forEach((actor, i) => {
        const [act, tallAct, glad] = restore[i];
        Object.assign(actor, { act, tallAct, glad: Math.max(0, glad - dt) });
      });
      if (previous === undefined) delete acts[ACT];
      else acts[ACT] = previous;
    }
    if (!cues.length) {
      cues = pair.map((_actor, i) => {
        const cue = new Sprite(new SpriteMaterial({map: cueMap(i, pixelTexture), transparent: true, depthWrite: false}));
        cue.scale.set(1.24, 1.24 * 11 / 13, 1);
        cue.renderOrder = 6;
        crew.group.add(cue);
        return cue;
      });
    }
    for (let i = 0; i < cues.length; ++i) {
      const actor = pair[i], cue = cues[i], overlap = phase >= 6.3 && phase < 7.8;
      cue.visible = !actor.busy && (overlap || (i === 0 ? phase < 3.15 : phase >= 3.15 && phase < 6.3));
      if (!cue.visible) continue;
      cue.position.set(actor.pos.x, actor.pos.y + height + 1.85 + (still ? 0 : .1 * wave(phase, 6)), actor.pos.z + .2);
    }
  };
  return crew;
}
