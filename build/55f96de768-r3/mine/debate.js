/* Hero-only extension to Fibo's existing crew rig. The base crew continues to
   own blend, landing, terrain, rendering and other characters' routines.
   Actors never translate horizontally here: original X/Z anchors determine
   screen order (world X alone does not, especially on the desktop camera). */

const NAMES = ["Veamoth", "KcinXavi"];
const ACT = "xqcuDebate";
const LENGTH = 12;
const STAMPS = [
  [[1.74, "r"], [2.33, "l"], [8.74, "r"]],
  [[4.43, "l"], [5.04, "r"], [9.41, "l"]],
];
const DUST = [0.85, 0.93, 1];
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const unit = (v) => clamp(v, 0, 1);
const smooth = (v) => v * v * (3 - 2 * v);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

function angry(pose, t, arm, still) {
  const far = arm === "r" ? "l" : "r";
  const side = arm === "r" ? -1 : 1;
  const chop = still ? 0 : Math.sin(t * 12);
  const shake = still ? 0 : Math.sin(t * 18);
  pose.lean = .29 + .16 * chop;
  pose.hx = -.22 + .19 * chop;
  pose.hy += .2 * shake;
  pose.roll = side * (.11 + .07 * shake);
  pose.twist = side * (.22 + .25 * chop);
  pose[arm + "x"] = -1.8 - .80 * chop;
  pose[arm + "z"] = side * (.23 + .24 * chop);
  pose[far + "x"] = -.78 + .56 * chop;
  pose[far + "z"] = -side * .54;
}

function palm(pose, t, arm, still) {
  const far = arm === "r" ? "l" : "r";
  const sign = arm === "r" ? 1 : -1;
  const tremor = still ? 0 : Math.sin(t * 8);
  // Bring the front hand up and inward to the forehead and lean into it.
  pose.lean = .14; pose.hx = .38;
  pose.hy = -.15 * sign;
  pose.hz = -.20 * sign + .04 * tremor;
  pose[arm + "x"] = -2.52 + .04 * tremor;
  pose[arm + "z"] = .42 * sign;
  pose[far + "x"] = -.34;
  pose[far + "z"] = .43 * sign;
}

function cross(pose, t, still) {
  const shake = still ? 0 : Math.sin(t * 11);
  pose.rx = pose.lx = -.96;
  pose.rz = .85; pose.lz = -.85;
  pose.lean = -.11;
  pose.hx = -.12;
  pose.hy += .58 * shake;
  pose.hz = .16 * shake;
}

function shrug(pose, t, role, still) {
  const swing = still ? 0 : Math.sin(t * 12 + role * Math.PI);
  pose.rx = -1.24 + .65 * swing;
  pose.lx = -1.24 - .65 * swing;
  pose.rz = -2.05 + .46 * swing;
  pose.lz = 2.05 + .46 * swing;
  pose.roll = .18 * swing;
  pose.lean = -.19;
  pose.hx = -.32;
  pose.hy += .25 * swing;
}

export function debatePose(pose, actor, partner, role, phase, still) {
  const aim = wrap(Math.atan2(partner.x - actor.x, partner.z - actor.z) - actor.face);
  // Cheat impossible back-of-head turns toward the camera, while the head
  // and torso still angle toward the other player.
  pose.yaw = clamp(aim, -1.13, 1.13);
  pose.hy = clamp((aim - pose.yaw) * .6, -.55, .55);
  pose.look = 0;

  const arm = role === 0 ? "r" : "l";
  if (phase < 2.85) {
    if (role === 0) angry(pose, phase, arm, still);
    else if (phase >= .84 && phase < 2.4) palm(pose, phase, arm, still);
    else cross(pose, phase, still);
  } else if (phase < 5.7) {
    if (role === 1) angry(pose, phase, arm, still);
    else if (phase >= 3.72 && phase < 5.45) palm(pose, phase, arm, still);
    else cross(pose, phase, still);
  } else if (phase < 7.65) {
    shrug(pose, phase, role, still);
  } else if (phase < 10.05) {
    angry(pose, phase + role * .26, arm, still);
  } else {
    cross(pose, phase, still);
    pose.hx = -.27;
  }

  if (!still) {
    for (const [hit, foot] of STAMPS[role]) {
      const d = phase - hit;
      if (d < -.40 || d > .23) continue;
      const up = d < -.11 ? smooth(unit((d + .40) / .29)) : 1 - smooth(unit((d + .11) / .11));
      const settle = d < 0 ? 0 : Math.sin(unit(d / .23) * Math.PI);
      pose[foot + "l"] = -.98 * up;
      pose.y = .22 * up - .16 * settle;
      pose.lean += .27 * settle;
      pose.hx += .19 * settle;
    }
  }
}

export function attachDebate(crew, { acts, sparks }) {
  const update = crew.update.bind(crew);
  let since = null, last = null;
  crew.update = (dt, time, options) => {
    const pair = NAMES.map((name) => crew.people.find((actor) => actor.name === name));
    if (!pair.every((actor) => actor?.landed)) {
      since = last = null;
      return update(dt, time, options);
    }
    since ??= time;
    const still = !!options.still;
    const elapsed = Math.max(0, time - since);
    const phase = still ? 1.1 : elapsed % LENGTH;
    const previous = acts[ACT];
    const restore = pair.map((actor) => [actor.act, actor.tallAct, actor.glad]);
    acts[ACT] = (pose, _time, actor) => {
      const role = NAMES.indexOf(actor.name);
      debatePose(pose, actor, pair[1 - role], role, phase, still);
    };
    try {
      // Xavi's original snowball partner detects no thrower and falls back
      // to his regular wave while the debate takes precedence.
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
    // A small ground-level puff under the stamping foot, never an overhead
    // bubble. Ignore skipped beats after tab pauses or motion changes.
    if (!still && last !== null && elapsed - last <= .25) {
      pair.forEach((actor, role) => {
        if (actor.busy) return;
        for (const [hit, foot] of STAMPS[role]) {
          const at = Math.floor(elapsed / LENGTH) * LENGTH + hit;
          if (last >= at || elapsed < at) continue;
          const side = foot === "r" ? -.20 : .20;
          const facing = actor.face + actor.pose.yaw;
          const dust = actor.pos.clone();
          dust.x += side * Math.cos(facing) + .16 * Math.sin(facing);
          dust.z += .16 * Math.cos(facing) - side * Math.sin(facing);
          sparks.burst(dust.setY(actor.floor + .08), 9, 2.8, DUST, .22, 9);
        }
      });
    }
    last = still ? null : elapsed;
  };
  return crew;
}
