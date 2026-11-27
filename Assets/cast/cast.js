// cast.js — reusable 2D cartoon cast for reels (formats C and E), drawn on a canvas, zero image assets.
// Every function is pure: same inputs, same drawing. Copy this file into a HyperFrames project's assets/
// and `import { person, prop, walkPose, talkMouth, CAST } from "./assets/cast.js"`.
//
// person(ctx, x, y, s, opts) draws one character standing with feet at (x, y), scale s (1 = ~470 px tall).
// It returns anchors { hL, hR, head, mouth, chest } so props and speech bubbles attach to the body.
//
// opts (all optional):
//   look        -1..1   eyes and head turn left/right
//   eyes        "open" | "wide" | "happy" | "closed" | "sad" | "angry" | "side"
//   mouth       "smile" | "grin" | "open" | "o" | "frown" | "flat" | "talk-a" | "talk-o"
//   brow        -1..1   down (angry/sad) .. up (surprised)
//   armL, armR  shoulder angle in radians from straight down; positive swings forward (+x for R, -x for L)
//   elbowL, elbowR  bend at the elbow in radians (0 = straight)
//   legs        stance spread 0..0.6;  stepL, stepR  per-leg forward swing (radians) for walking
//   jump        px lifted off the ground;  bob  px body bob;  lean  -1..1 body lean
//   outfit      { shirt, pants, mundu, hair, hairStyle, skin, glasses, moustache, beard, cap, saree }
//               hairStyle: "short" | "long" | "bun" | "bald" | "spiky" | "grey"
// Facing: characters face the viewer; `look` turns the face. Draw back-to-front: background people first.

export const INK = "#151515";
export const SKINS = { light: "#f6d2b0", wheat: "#e8b98e", brown: "#c98c5a", deep: "#8d5a3b" };

// a few ready-made people; spread one over your own overrides: { ...CAST.chettan.outfit, shirt: "#..." }
export const CAST = {
  hero:     { outfit: { shirt: "#f0b429", pants: "#2e3a59", hair: "#4a2f1c", hairStyle: "short", skin: SKINS.wheat, glasses: true } },
  chettan:  { outfit: { shirt: "#ffffff", mundu: "#f7f3e8", hair: "#1d1a18", hairStyle: "short", skin: SKINS.brown, moustache: true } },
  chechi:   { outfit: { saree: "#2a9d8f", hair: "#1d1a18", hairStyle: "bun", skin: SKINS.brown } },
  appooppan:{ outfit: { shirt: "#e9e2d0", mundu: "#f7f3e8", hair: "#d9d9d9", hairStyle: "grey", skin: SKINS.brown, glasses: true, moustache: true } },
  kid:      { outfit: { shirt: "#e76f51", pants: "#264653", hair: "#2b1d14", hairStyle: "spiky", skin: SKINS.wheat } },
  boss:     { outfit: { shirt: "#3d5a80", pants: "#1f2937", hair: "#2b2b2b", hairStyle: "short", skin: SKINS.light, beard: true } },
  friend:   { outfit: { shirt: "#e05d8a", pants: "#3b3b58", hair: "#3b2a20", hairStyle: "long", skin: SKINS.light } },
};

const clamp01 = (x) => Math.min(1, Math.max(0, x));

// walking: phase from time; returns options to spread into person()
export function walkPose(t, speed = 1) {
  const p = t * Math.PI * 2 * 1.6 * speed;
  return { stepL: 0.35 * Math.sin(p), stepR: -0.35 * Math.sin(p), armL: 0.12 - 0.3 * Math.sin(p), armR: 0.12 + 0.3 * Math.sin(p), bob: -Math.abs(Math.sin(p)) * 6 };
}

// lip flap while a word is being spoken; words = [{s, e}] in composition seconds (from ElevenLabs timings)
export function talkMouth(t, words, rest = "smile") {
  const w = words.find((w) => t >= w.s && t < w.e);
  if (!w) return rest;
  const k = Math.sin((t - w.s) * Math.PI * 2 * 6.5);
  return k > 0.35 ? "talk-a" : k < -0.35 ? "talk-o" : "flat";
}

function limb(c, a, ang, len, bend, s) {
  const el = { x: a.x + Math.sin(ang) * len / 2, y: a.y + Math.cos(ang) * len / 2 };
  const b2 = ang + bend;
  const h = { x: el.x + Math.sin(b2) * len / 2, y: el.y + Math.cos(b2) * len / 2 };
  c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(el.x, el.y); c.lineTo(h.x, h.y); c.stroke();
  return h;
}

export function person(c, x, y, s = 1, o = {}) {
  const f = Object.assign({ shirt: "#f0b429", pants: "#2e3a59", hair: "#4a2f1c", hairStyle: "short", skin: SKINS.wheat }, o.outfit || {});
  const look = o.look || 0, jump = o.jump || 0, bob = o.bob || 0, lean = (o.lean || 0) * 14 * s;
  y -= jump;
  c.save(); c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = INK;
  const hip = { x: x + lean * 0.3, y: y - 150 * s + bob };
  const sh = { x: x + lean, y: y - 300 * s + bob };

  // ---- legs (or mundu / saree hem) ----
  const spread = o.legs ?? 0.15;
  c.lineWidth = 11 * s;
  const feet = [];
  for (const [d, step] of [[-1, o.stepL || 0], [1, o.stepR || 0]]) {
    const top = { x: hip.x + d * 18 * s, y: hip.y };
    const fx = x + d * (20 + spread * 60) * s + Math.sin(step) * 60 * s;
    const fy = y - 8 * s - Math.max(0, -Math.cos(step + Math.PI / 2)) * 0;
    c.beginPath(); c.moveTo(top.x, top.y); c.lineTo(fx, fy); c.stroke();
    feet.push({ x: fx, y: fy, d });
  }
  for (const ft of feet) { c.fillStyle = INK; c.beginPath(); c.ellipse(ft.x + ft.d * 9 * s, ft.y + 4 * s, 21 * s, 9 * s, 0, 0, 7); c.fill(); }

  // ---- body ----
  const bw = 108 * s, bh = 190 * s, bx = sh.x - bw / 2, by = sh.y - 20 * s;
  c.lineWidth = 6 * s;
  if (f.saree) {
    c.fillStyle = f.saree; c.beginPath(); c.moveTo(bx + 6 * s, by + 30 * s); c.quadraticCurveTo(sh.x, by - 10 * s, bx + bw - 6 * s, by + 30 * s);
    c.lineTo(x + 70 * s, y - 30 * s); c.lineTo(x - 70 * s, y - 30 * s); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = "#e9c46a"; c.lineWidth = 8 * s; c.beginPath(); c.moveTo(x - 66 * s, y - 42 * s); c.lineTo(x + 66 * s, y - 42 * s); c.stroke();
    c.beginPath(); c.moveTo(bx + 14 * s, by + 34 * s); c.lineTo(bx + bw - 10 * s, by + bh * 0.62); c.stroke(); c.strokeStyle = INK;
  } else {
    c.fillStyle = f.shirt; c.beginPath(); c.roundRect(bx, by, bw, bh * (f.mundu ? 0.62 : 1), [44 * s, 44 * s, f.mundu ? 8 * s : 30 * s, f.mundu ? 8 * s : 30 * s]); c.fill(); c.stroke();
    if (f.mundu) {
      c.fillStyle = f.mundu; c.beginPath(); c.moveTo(bx + 2 * s, by + bh * 0.58); c.lineTo(bx + bw - 2 * s, by + bh * 0.58);
      c.lineTo(x + 62 * s, y - 34 * s); c.lineTo(x - 62 * s, y - 34 * s); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = "#d4a017"; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(x - 58 * s, y - 46 * s); c.lineTo(x + 58 * s, y - 46 * s); c.stroke(); c.strokeStyle = INK;
    }
    c.strokeStyle = "rgba(255,255,255,0.45)"; c.lineWidth = 7 * s; c.beginPath(); c.moveTo(bx + 22 * s, by + 40 * s); c.lineTo(bx + 22 * s, by + bh * (f.mundu ? 0.5 : 0.85)); c.stroke(); c.strokeStyle = INK;
  }

  // ---- arms ----
  c.lineWidth = 11 * s; const L = 124 * s;
  const shL = { x: sh.x - 46 * s, y: sh.y + 12 * s }, shR = { x: sh.x + 46 * s, y: sh.y + 12 * s };
  const hL = limb(c, shL, -(o.armL ?? 0.22), L, -(o.elbowL || 0), s);
  const hR = limb(c, shR, (o.armR ?? 0.22), L, (o.elbowR || 0), s);
  for (const h of [hL, hR]) { c.fillStyle = f.skin; c.lineWidth = 5 * s; c.beginPath(); c.arc(h.x, h.y, 13 * s, 0, 7); c.fill(); c.stroke(); }
  c.lineWidth = 11 * s;

  // ---- head ----
  const r = 86 * s, hx = sh.x + look * 8 * s, hy = sh.y - 92 * s;
  if (f.hairStyle === "long" || f.hairStyle === "bun") { // back hair
    c.fillStyle = f.hair; c.lineWidth = 6 * s; c.beginPath(); c.ellipse(hx, hy + (f.hairStyle === "long" ? 30 * s : 0), r * 1.12, r * (f.hairStyle === "long" ? 1.2 : 1.04), 0, 0, 7); c.fill(); c.stroke();
    if (f.hairStyle === "bun") { c.beginPath(); c.arc(hx, hy - r * 1.05, r * 0.38, 0, 7); c.fill(); c.stroke(); }
  }
  c.fillStyle = f.skin; c.lineWidth = 6 * s; c.beginPath(); c.arc(hx, hy, r, 0, 7); c.fill(); c.stroke();
  c.fillStyle = "rgba(230,110,110,0.22)"; for (const d of [-1, 1]) { c.beginPath(); c.ellipse(hx + d * 50 * s + look * 6 * s, hy + 30 * s, 16 * s, 10 * s, 0, 0, 7); c.fill(); }
  // front hair
  c.fillStyle = f.hair; c.lineWidth = 6 * s;
  if (f.hairStyle === "short" || f.hairStyle === "long" || f.hairStyle === "bun" || f.hairStyle === "grey") {
    c.beginPath(); c.arc(hx, hy, r, Math.PI * 1.03, Math.PI * 1.97); c.quadraticCurveTo(hx + r * 0.35 + look * 10 * s, hy - r * 0.32, hx - r * 0.97, hy - r * 0.22); c.closePath(); c.fill(); c.stroke();
  } else if (f.hairStyle === "spiky") {
    // a cap of hair plus tapered strands of different lengths leaning the same way (not even spikes)
    c.beginPath(); c.arc(hx, hy, r, Math.PI * 1.03, Math.PI * 1.97); c.quadraticCurveTo(hx + r * 0.3, hy - r * 0.42, hx - r * 0.97, hy - r * 0.22); c.closePath(); c.fill(); c.stroke();
    const strands = [[-0.55, 0.5], [-0.2, 0.75], [0.15, 0.6], [0.45, 0.42]];
    for (const [px, len] of strands) {
      const bx2 = hx + px * r, by2 = hy - Math.sqrt(Math.max(0, 1 - px * px)) * r * 0.98;
      c.beginPath(); c.moveTo(bx2 - r * 0.16, by2 + r * 0.05); c.quadraticCurveTo(bx2 - r * 0.05, by2 - r * len * 0.6, bx2 + r * 0.22, by2 - r * len); c.quadraticCurveTo(bx2 + r * 0.06, by2 - r * len * 0.35, bx2 + r * 0.16, by2 + r * 0.05); c.closePath(); c.fill(); c.stroke();
    }
  } else if (f.hairStyle === "bald") {
    c.beginPath(); c.arc(hx - r * 0.95, hy, r * 0.22, Math.PI * 0.5, Math.PI * 1.5); c.fill(); c.beginPath(); c.arc(hx + r * 0.95, hy, r * 0.22, -Math.PI * 0.5, Math.PI * 0.5); c.fill();
  }
  if (f.cap) { c.fillStyle = f.cap; c.beginPath(); c.arc(hx, hy - 8 * s, r * 1.02, Math.PI, 0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.ellipse(hx + r * 0.7 * (look >= 0 ? 1 : -1), hy - 10 * s, r * 0.55, r * 0.14, 0, 0, 7); c.fill(); c.stroke(); }

  // eyes
  const ex = look * 7 * s, eyes = o.eyes || "open";
  for (const d of [-1, 1]) {
    const cx2 = hx + d * 30 * s + ex, cy2 = hy + 6 * s;
    c.lineWidth = 5 * s;
    if (eyes === "happy") { c.beginPath(); c.arc(cx2, cy2 + 6 * s, 11 * s, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    else if (eyes === "closed") { c.beginPath(); c.arc(cx2, cy2 - 2 * s, 11 * s, Math.PI * 0.15, Math.PI * 0.85); c.stroke(); }
    else {
      const rr = eyes === "wide" ? 15 : 11;
      c.fillStyle = "#fff"; c.beginPath(); c.arc(cx2, cy2, rr * s, 0, 7); c.fill(); c.lineWidth = 3 * s; c.stroke();
      const px = eyes === "side" ? d * 0 + 5 : look * 3;
      c.fillStyle = INK; c.beginPath(); c.arc(cx2 + px * s, cy2 + (eyes === "sad" ? 3 : 1) * s, (eyes === "wide" ? 5 : 6) * s, 0, 7); c.fill();
      if (eyes === "sad" || eyes === "angry") { c.fillStyle = f.skin; c.beginPath(); c.rect(cx2 - 14 * s, cy2 - 16 * s, 28 * s, 10 * s); c.fill(); }
    }
  }
  // brows
  const br = o.brow ?? (eyes === "angry" ? -1 : eyes === "sad" ? -0.6 : 0);
  c.lineWidth = 5 * s; c.strokeStyle = f.hairStyle === "grey" ? "#9a9a9a" : INK;
  for (const d of [-1, 1]) {
    const inner = eyes === "angry" ? 8 : eyes === "sad" ? -8 : 0;
    c.beginPath(); c.moveTo(hx + d * 18 * s + ex, hy - 28 * s - br * 10 * s + inner * s); c.lineTo(hx + d * 44 * s + ex, hy - 30 * s - br * 12 * s - inner * 0.6 * s); c.stroke();
  }
  c.strokeStyle = INK;
  if (f.glasses) { c.lineWidth = 4 * s; for (const d of [-1, 1]) { c.beginPath(); c.arc(hx + d * 30 * s + ex, hy + 6 * s, 22 * s, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(hx - 8 * s + ex, hy + 4 * s); c.lineTo(hx + 8 * s + ex, hy + 4 * s); c.stroke(); }
  // mouth
  const mx = hx + ex, my = hy + 40 * s, m = o.mouth || "smile";
  c.lineWidth = 5 * s;
  if (f.moustache) { c.fillStyle = f.hairStyle === "grey" ? "#cfcfcf" : INK; c.beginPath(); c.ellipse(mx - 13 * s, my - 10 * s, 15 * s, 7 * s, 0.2, 0, 7); c.ellipse(mx + 13 * s, my - 10 * s, 15 * s, 7 * s, -0.2, 0, 7); c.fill(); }
  if (f.beard) { c.fillStyle = f.hair; c.beginPath(); c.arc(hx, hy + 10 * s, r * 0.98, Math.PI * 0.12, Math.PI * 0.88); c.quadraticCurveTo(hx, hy + r * 0.55, hx + r * 0.95, hy + r * 0.38); c.fill(); c.stroke(); }
  if (m === "smile") { c.beginPath(); c.arc(mx, my - 6 * s, 20 * s, 0.2, Math.PI - 0.2); c.stroke(); }
  else if (m === "frown") { c.beginPath(); c.arc(mx, my + 14 * s, 18 * s, Math.PI + 0.3, -0.3); c.stroke(); }
  else if (m === "flat") { c.beginPath(); c.moveTo(mx - 14 * s, my + 2 * s); c.lineTo(mx + 14 * s, my + 2 * s); c.stroke(); }
  else {
    const [w, h, half] = { grin: [30, 18, true], open: [16, 15, false], o: [10, 12, false], "talk-a": [18, 13, false], "talk-o": [11, 9, false] }[m] || [16, 15, false];
    c.fillStyle = "#7a1f22"; c.beginPath(); c.ellipse(mx, my + 2 * s, w * s, h * s, 0, 0, half ? Math.PI : Math.PI * 2); if (half) c.closePath(); c.fill(); c.stroke();
    if (half) { c.fillStyle = "#fff"; c.fillRect(mx - w * 0.7 * s, my + 2 * s, w * 1.4 * s, 5 * s); }
  }
  c.restore();
  return { hL, hR, head: { x: hx, y: hy, r }, mouth: { x: mx, y: my }, chest: { x: sh.x, y: sh.y + 60 * s }, feet };
}

// ---------- props: prop(ctx, kind, x, y, scale, rotation) ----------
export const PROPS = ["chai", "phone", "rupee", "coin", "bag", "keys", "bulb", "box", "calendar", "umbrella", "cup", "paperclip", "pen", "knob", "stove", "car", "house", "arrow-up", "arrow-down", "question", "exclaim"];
export function prop(c, kind, x, y, s = 1, rot = 0, opt = {}) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.lineJoin = "round"; c.lineCap = "round"; c.strokeStyle = INK; c.lineWidth = 4;
  const P = {
    chai() { c.fillStyle = "rgba(230,245,245,0.9)"; c.beginPath(); c.moveTo(-16, -40); c.lineTo(18, -40); c.lineTo(13, 10); c.lineTo(-11, 10); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#b5652b"; c.beginPath(); c.moveTo(-14, -26); c.lineTo(16, -26); c.lineTo(12, 8); c.lineTo(-10, 8); c.closePath(); c.fill(); c.fillStyle = "#e9d4b8"; c.fillRect(-14, -28, 30, 5); },
    phone() { c.fillStyle = "#222"; c.beginPath(); c.roundRect(-24, -44, 48, 88, 8); c.fill(); c.stroke(); c.fillStyle = opt.screen || "#7cc6fe"; c.fillRect(-19, -36, 38, 70); },
    rupee() { c.fillStyle = "#a7c957"; c.beginPath(); c.roundRect(-55, -26, 110, 52, 5); c.fill(); c.stroke(); c.fillStyle = INK; c.font = "900 34px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(opt.label || "₹500", 0, 2); },
    coin() { c.fillStyle = "#f2c94c"; c.beginPath(); c.arc(0, 0, 26, 0, 7); c.fill(); c.stroke(); c.fillStyle = INK; c.font = "900 24px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(opt.label || "₹", 0, 1); },
    bag() { c.fillStyle = "#c8a165"; c.beginPath(); c.moveTo(-40, -20); c.quadraticCurveTo(-60, 50, 0, 50); c.quadraticCurveTo(60, 50, 40, -20); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-18, -28); c.lineTo(18, -28); c.lineTo(10, -20); c.lineTo(-10, -20); c.closePath(); c.fill(); c.stroke(); c.fillStyle = INK; c.font = "900 40px Inter, sans-serif"; c.textAlign = "center"; c.fillText(opt.label || "₹", 0, 30); },
    keys() { c.lineWidth = 6; c.strokeStyle = "#c99a1e"; c.beginPath(); c.arc(0, -20, 18, 0, 7); c.stroke(); c.fillStyle = "#f2c94c"; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.roundRect(-6, -4, 12, 60, 4); c.fill(); c.stroke(); c.fillRect(6, 34, 14, 8); c.strokeRect(6, 34, 14, 8); },
    bulb() { const g = c.createRadialGradient(0, 0, 10, 0, 0, 110); g.addColorStop(0, "rgba(255,230,120,0.8)"); g.addColorStop(1, "rgba(255,230,120,0)"); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 110, 0, 7); c.fill(); c.fillStyle = "#ffe066"; c.lineWidth = 5; c.beginPath(); c.arc(0, -6, 40, Math.PI * 0.8, Math.PI * 2.2); c.lineTo(16, 44); c.lineTo(-16, 44); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#9aa0a6"; c.fillRect(-16, 44, 32, 18); c.strokeRect(-16, 44, 32, 18); },
    box() { c.fillStyle = "#d4a373"; c.fillRect(-50, -36, 100, 72); c.strokeRect(-50, -36, 100, 72); c.beginPath(); c.moveTo(-50, -12); c.lineTo(50, -12); c.stroke(); },
    calendar() { c.fillStyle = "#fff"; c.fillRect(-60, -60, 120, 120); c.strokeRect(-60, -60, 120, 120); c.fillStyle = "#e76f51"; c.fillRect(-60, -60, 120, 34); c.strokeRect(-60, -60, 120, 34); c.fillStyle = INK; c.font = "900 52px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(opt.label || "31", 0, 20); c.fillStyle = "#fff"; c.font = "900 20px Inter, sans-serif"; c.fillText(opt.month || "MAY", 0, -43); },
    umbrella() { c.fillStyle = opt.color || "#555"; c.beginPath(); c.arc(0, 0, 80, Math.PI, 0); c.quadraticCurveTo(40, -14, 0, 0); c.quadraticCurveTo(-40, -14, -80, 0); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 90); c.arc(-12, 90, 12, 0, Math.PI); c.stroke(); },
    cup() { c.fillStyle = "#e9ecef"; c.beginPath(); c.moveTo(-26, -30); c.lineTo(26, -30); c.lineTo(20, 30); c.lineTo(-20, 30); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(30, 0, 12, -1.3, 1.3); c.stroke(); },
    paperclip() { const p = new Path2D("M-10 40 L-10 -30 A16 16 0 0 1 22 -30 L22 30 A10 10 0 0 1 2 30 L2 -18"); c.lineWidth = 9; c.stroke(p); c.lineWidth = 5; c.strokeStyle = "#e23b3b"; c.stroke(p); },
    pen() { c.fillStyle = "#2f80d1"; c.beginPath(); c.ellipse(0, 0, 42, 18, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(38, 0); c.lineTo(62, -18); c.lineTo(62, 18); c.closePath(); c.fill(); c.stroke(); },
    knob() { c.fillStyle = "#e9b949"; c.fillRect(-8, 0, 16, 40); c.strokeRect(-8, 0, 16, 40); c.beginPath(); c.arc(0, -8, 30, 0, 7); c.fill(); c.stroke(); },
    stove() { c.fillStyle = "#2e8b57"; c.beginPath(); c.roundRect(-55, -30, 110, 60, 8); c.fill(); c.stroke(); c.fillStyle = "#ffb703"; c.beginPath(); c.moveTo(-22, -58); c.quadraticCurveTo(-8, -40, -22, -34); c.quadraticCurveTo(-36, -40, -22, -58); c.fill(); },
    car() { c.fillStyle = opt.color || "#d62828"; c.beginPath(); c.roundRect(-110, -30, 220, 60, 16); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-60, -30); c.lineTo(-35, -70); c.lineTo(45, -70); c.lineTo(70, -30); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#bde0fe"; c.fillRect(-30, -62, 32, 28); c.fillRect(10, -62, 32, 28); c.fillStyle = INK; for (const wx of [-62, 62]) { c.beginPath(); c.arc(wx, 32, 24, 0, 7); c.fill(); c.fillStyle = "#adb5bd"; c.beginPath(); c.arc(wx, 32, 10, 0, 7); c.fill(); c.fillStyle = INK; } },
    house() { c.fillStyle = "#f2e6cf"; c.fillRect(-90, -50, 180, 110); c.strokeRect(-90, -50, 180, 110); c.fillStyle = "#c4473a"; c.beginPath(); c.moveTo(-110, -50); c.lineTo(0, -130); c.lineTo(110, -50); c.closePath(); c.fill(); c.stroke(); c.fillStyle = "#7a4b2a"; c.fillRect(-20, 0, 40, 60); c.strokeRect(-20, 0, 40, 60); },
    "arrow-up"() { c.fillStyle = "#2a9d8f"; c.beginPath(); c.moveTo(0, -60); c.lineTo(45, -10); c.lineTo(18, -10); c.lineTo(18, 60); c.lineTo(-18, 60); c.lineTo(-18, -10); c.lineTo(-45, -10); c.closePath(); c.fill(); c.stroke(); },
    "arrow-down"() { c.rotate(Math.PI); c.fillStyle = "#e63946"; c.beginPath(); c.moveTo(0, -60); c.lineTo(45, -10); c.lineTo(18, -10); c.lineTo(18, 60); c.lineTo(-18, 60); c.lineTo(-18, -10); c.lineTo(-45, -10); c.closePath(); c.fill(); c.stroke(); },
    question() { c.fillStyle = "#fff"; c.font = "900 110px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 10; c.strokeText("?", 0, 0); c.fillText("?", 0, 0); },
    exclaim() { c.fillStyle = "#ffd23f"; c.font = "900 110px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 10; c.strokeText("!", 0, 0); c.fillText("!", 0, 0); },
  };
  (P[kind] || (() => {}))();
  c.restore();
}

// an item thrown from one point to another along an arc, k = 0..1
export const arcPath = (p, q, k, h = 160) => ({ x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k - Math.sin(Math.PI * clamp01(k)) * h });

// speech bubble anchored above a head; text in any script (set font to Noto Sans Malayalam for Malayalam)
export function bubble(c, x, y, text, { font = "800 44px Inter, sans-serif", pad = 26, maxW = 520, tail = "down" } = {}) {
  c.save(); c.font = font; const w = Math.min(maxW, c.measureText(text).width) + pad * 2, h = 44 * 1.5 + pad;
  c.fillStyle = "#fff"; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(x - w / 2, y - h, w, h, 28); c.fill(); c.stroke();
  if (tail === "down") { c.beginPath(); c.moveTo(x - 18, y - 3); c.lineTo(x - 30, y + 34); c.lineTo(x + 10, y - 3); c.closePath(); c.fill(); c.stroke(); c.fillRect(x - 20, y - 9, 34, 10); }
  c.fillStyle = INK; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, x, y - h / 2, maxW); c.restore();
}
