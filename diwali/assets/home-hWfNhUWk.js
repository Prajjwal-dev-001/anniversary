import { s as n0, b as F } from "./environment-Dqc8w8Lp.js";
import {
  a as B,
  n as J,
  M as W,
  Y as c0,
  f as canvasTexClass,
  g as x0,
  d as d0,
  D as Z,
  G as P,
  y as A,
  U as PointLight,
} from "./world-opFD36TP.js";

let T;
const U = new Map();
function f0(d) {
  if (U.has(d)) return U.get(d);
  ((T ||= new c0().load("/art/home-atlas.webp")), (T.colorSpace = x0));
  const a = new d0({ map: T, roughness: 0.95, side: Z });
  return (U.set(d, a), a);
}

function createPhotoTexture(title, subtitle, icon) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 300;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, "#3b1754");
  grad.addColorStop(0.5, "#5c2150");
  grad.addColorStop(1, "#220c38");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 300);

  ctx.fillStyle = "rgba(255, 220, 240, 0.8)";
  for (let i = 0; i < 24; i++) {
    const sx = (i * 47) % 256;
    const sy = (i * 73) % 200;
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 3) + 1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#ff80ab";
  ctx.font = "48px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(icon || "💑", 128, 120);

  ctx.strokeStyle = "#f7c6c7";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 240, 284);

  ctx.fillStyle = "#ffe4f0";
  ctx.font = "bold 20px 'Segoe UI', Arial, sans-serif";
  ctx.shadowColor = "rgba(255, 105, 180, 0.9)";
  ctx.shadowBlur = 8;
  ctx.fillText(title, 128, 180);
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#e6c9ff";
  ctx.font = "14px 'Segoe UI', Arial, sans-serif";
  ctx.fillText(subtitle, 128, 215);

  const tex = new canvasTexClass(c);
  tex.colorSpace = x0;
  return new d0({
    map: tex,
    roughness: 0.55,
    emissive: 16758490,
    emissiveMap: tex,
    emissiveIntensity: 0.22,
  });
}

function createAnniversaryWallDecor(
  mainText = "Happy 2nd Month Anniversary ❤️",
  subText = "iglu ❤️ uglu • Forever & Always",
  width = 3.2,
  height = 0.95,
) {
  const cvs = document.createElement("canvas");
  cvs.width = 1024;
  cvs.height = 300;
  const ctx = cvs.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 1024, 300);
  grad.addColorStop(0, "rgba(52, 18, 62, 0.92)");
  grad.addColorStop(0.5, "rgba(86, 28, 84, 0.92)");
  grad.addColorStop(1, "rgba(48, 16, 58, 0.92)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 300);

  // Rose-gold & baby-pink glowing border
  ctx.strokeStyle = "#ffb6d9";
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 1004, 280);
  ctx.strokeStyle = "#f7c6c7";
  ctx.lineWidth = 3;
  ctx.strokeRect(22, 22, 980, 256);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "#ff69b4";
  ctx.shadowBlur = 24;
  ctx.fillStyle = "#fff0f7";
  ctx.font = "bold 54px 'Segoe UI', Arial, sans-serif";
  ctx.fillText(mainText, 512, 122, 930);

  ctx.shadowColor = "#d8b4f8";
  ctx.shadowBlur = 12;
  ctx.fillStyle = "#f3d6ff";
  ctx.font = "600 30px 'Segoe UI', Arial, sans-serif";
  ctx.fillText(subText, 512, 206, 900);

  const tex = new canvasTexClass(cvs);
  tex.colorSpace = x0;
  const mat = new W({
    map: tex,
    transparent: true,
    side: Z,
    toneMapped: false,
  });
  const mesh = new B(new J(width, height), mat);
  mesh.userData.dynamic = true;
  return mesh;
}

function createHeartBalloon(root, x, y, z, colorHex, stringLen = 1.1) {
  const g = new P();
  g.position.set(x, y, z);
  g.userData.dynamic = true;
  g.userData.baseY = y;
  g.userData.phase = x * 0.6 + z * 0.5;

  const b = A(g);
  const lLobe = b.sphere(-0.1, 0.08, 0, 0.15, colorHex);
  lLobe.scale.set(1.0, 1.08, 0.85);
  const rLobe = b.sphere(0.1, 0.08, 0, 0.15, colorHex);
  rLobe.scale.set(1.0, 1.08, 0.85);
  const tip = b.cylinder(0, -0.07, 0, 0.16, 0.015, 0.24, colorHex);
  tip.scale.set(1.08, 1, 0.82);
  b.cylinder(0, -stringLen * 0.5 - 0.1, 0, 0.008, 0.008, stringLen, 0xf7c6c7);

  root.add(g);
  return g;
}

function addRosePetal(builder, x, y, z, rotY, colorHex) {
  const petal = builder.box(x, y, z, 0.16, 0.014, 0.11, colorHex);
  petal.rotation.y = rotY;
  return petal;
}

function O(d, a, e, b, l, m, y, v = 0) {
  const w = new J(m, y),
    c = w.attributes.uv;
  for (let s = 0; s < c.count; s++)
    c.setXY(
      s,
      (c.getX(s) * 0.98 + (a % 3) + 0.01) / 3,
      (c.getY(s) * 0.98 + (a < 3 ? 1 : 0) + 0.01) / 2,
    );
  const r = new B(w, f0(a));
  return (
    r.position.set(e, b, l),
    (r.rotation.y = v),
    (r.receiveShadow = !0),
    d.add(r),
    r
  );
}

function p0(d) {
  const { root: a, box: e, cylinder: b, sphere: l, sign: m } = d,
    y = O(a, 1, -8, 1.09, -6.4, 2.75, 2.5);
  y.rotation.x = -Math.PI / 2;
  for (const r of [-8.65, -7.35]) {
    const s = e(r, 1.12, -8.2, 1.13, 0.27, 0.62, 0xffd6e7);
    s.rotation.y = 0.03;
  }
  for (const r of [-8.7, -5.3])
    (e(r, 2.95, -9.5, 0.09, 0.09, 0.15, 0xd8b4f8),
      O(a, 0, r, 2, -9.43, 0.65, 1.9));
  e(-7, 3, -9.4, 4.2, 0.07, 0.1, 0xf7c6c7);
  for (const [r, s, D, h, M] of [
    [-4.5, -9.78, 1.5, 1.15, 3],
    [-9.3, -9.77, 1.15, 1.45, 4],
    [6.9, 0.17, 1.5, 1.15, 3],
  ])
    (e(r, 2.15, s - 0.02, D + 0.15, h + 0.15, 0.08, 0xf7c6c7),
      O(a, M, r, 2.15, s + 0.035, D, h));
  const v = e(-7.6, 1.02, -2.05, 0.65, 0.1, 0.55, 0xd8b4f8);
  v.rotation.y = -0.18;
  for (let r = 0; r < 3; r++)
    e(
      -8.7 + r * 0.19,
      1.05,
      -2,
      0.1,
      0.03,
      0.45,
      [0xffb6d9, 0xd8b4f8, 0xf7c6c7][r],
    );
  b(-7, 1.18, -2.28, 0.13, 0.11, 0.3, 0xf7c6c7);
  for (let r = 0; r < 4; r++) {
    const s = b(-7.08 + r * 0.05, 1.42, -2.28, 0.018, 0.018, 0.35, 0xff80ab);
    s.rotation.z = (r - 1.5) * 0.1;
  }
  l(-9.3, 0.23, -4.6, 0.21, 0xffb6d9);
  for (let r = 0; r < 3; r++) {
    e(-9, 0.25 + r * 0.3, 9, 2, 0.09, 0.65, 0xc8a2c8);
    for (const s of [-0.5, 0.15])
      e(-9 + s, 0.34 + r * 0.3, 9, 0.25, 0.13, 0.42, 0xffb6d9);
  }
  for (let r = 0; r < 3; r++)
    e(
      -3.7,
      3.07 + r * 0.1,
      -8.5,
      1.4,
      0.09,
      0.7,
      [0xffd6e7, 0xd8b4f8, 0xf7c6c7][r],
    );
  const w = O(a, 5, -2.58, 2.02, -7.74, 0.6, 0.75);
  m("2ND MONTH LOVE", -2.58, 1.95, -7.67, 0.54, "#ffe4f0", "#7b2869");
  m("IGLU ❤️ UGLU", -2.58, 1.76, -7.67, 0.58, "#f3d6ff", "#5c1f5c");
  for (const r of [3.9, 4.5, 5.1]) b(r, 1.42, -9, 0.12, 0.12, 0.48, 0xf7c6c7);
  const c = new B(
    new J(3.8, 3.4),
    new W({ color: 0xffd1e6, transparent: !0, opacity: 0.12, depthWrite: !1 }),
  );
  return (
    (c.userData.dynamic = !0),
    (c.rotation.x = -Math.PI / 2),
    (c.rotation.z = -0.3),
    c.position.set(-6.8, 0.057, -6.8),
    a.add(c),
    {
      update(r) {
        ((c.visible = !r.night), (w.visible = !0));
      },
    }
  );
}

function M0(d) {
  const a = A(d),
    { box: e, sphere: b, cylinder: l, plant: m, rug: y, sign: v } = a;
  ((a.bounds = { minX: -11, maxX: 11, minZ: -10, maxZ: 14 }),
    (a.spawn = { x: -5, z: -4 }),
    (a.camera = { radius: 26, pitch: 0.9, yaw: 0 }),
    n0(a, { width: 28, length: 36 }),
    e(0, -0.32, 1.4, 25, 0.55, 30, 0x9b82a8),
    e(0, -0.02, 0, 22, 0.2, 20, 0xfff0f6, !1, "tile"),
    e(0, 0.01, 12, 22, 0.2, 4, 0xf7d6e6, !1, "tile"));
  // Soft pastel baby-pink, lavender & cream room floor tiles
  for (const [o, t, i, n, x] of [
    [-6.4, -5.5, 9, 9, 0xffdfec],
    [6.4, -5.5, 9, 9, 0xe8d7ff],
    [-6.4, 4.5, 9, 10, 0xf6e6ff],
    [6.4, 4.5, 9, 10, 0xffe6f0],
  ])
    e(o, 0.035, t, i, 0.025, n, x, !1, "tile");

  // Exact house wall geometry + POV ceiling toggle
  const w = [],
    c = (o, t, i, n, x = 3) => {
      const f = e(o, x / 2 + 0.12, t, i, x, n, 0xfff4f8, !0);
      ((f.userData.dynamic = !0),
        w.push({ mesh: f, height: x }),
        e(o, 0.18, t, i + 0.03, 0.18, n + 0.03, 0xd8b4f8));
    };
  (c(0, -10, 22, 0.25),
    c(-11, 0, 0.25, 20),
    c(11, 0, 0.25, 20, 0.8),
    c(-6.2, 10, 9.5, 0.25, 0.8),
    c(6.2, 10, 9.5, 0.25, 0.8));
  for (const o of [-1.8, 1.8])
    (c(o, -8, 0.16, 4), c(o, 0, 0.16, 5.5, 0.9), c(o, 8, 0.16, 4, 0.9));
  (c(-6.4, -0.7, 9, 0.2, 0.8), c(6.4, -0.7, 9, 0.2, 0.8));

  // Roof & exact cozy iglu~uglu house baby-pink banner
  const r = new P();
  d.add(r);
  const s = A(r);
  (s.box(0, 3.18, 0, 22, 0.04, 20, 0xffeaf2),
    s.box(0, 3.35, 0, 23, 0.3, 21, 0xe8b4cb),
    s.box(0, 3.7, -1, 22, 0.4, 19, 0xf2c6da),
    s.sign("iglu~uglu house", 0, 3.05, 10.65, 3.8, "#ffb0c8", "#ffffff"));
  for (const o of [-6.5, 6.5]) {
    (s.box(o, 1.85, 10.18, 2.8, 1.6, 0.12, 0x7b4c7a),
      s.box(o, 1.85, 10.27, 0.07, 1.65, 0.07, 0xf7c6c7),
      s.box(o, 1.85, 10.27, 2.9, 0.07, 0.07, 0xf7c6c7),
      s.box(o, 2.8, 10.4, 3.2, 0.16, 0.8, 0xe8b4cb));
    for (const t of [-1.65, 1.65])
      s.box(o + t, 1.85, 10.24, 0.35, 1.8, 0.08, 0xd8b4f8);
  }
  (s.box(0, 3.9, -10, 23, 0.65, 0.15, 0xffd6e7),
    s.box(-11.4, 3.9, 0, 0.15, 0.65, 20, 0xffd6e7),
    s.box(11.4, 3.9, 0, 0.15, 0.65, 20, 0xffd6e7),
    s.cylinder(-6, 4.4, -5, 0.9, 0.95, 1.4, 0xd8b4f8),
    s.cylinder(-6, 5.15, -5, 0.7, 0.9, 0.12, 0xf7c6c7),
    (r.visible = !1),
    (a.roof = r),
    (a.setPOV = (o) => {
      r.visible = o;
      for (const { mesh: t, height: i } of w)
        ((t.scale.y = o ? 3 / i : 1), (t.position.y = (o ? 3 : i) / 2 + 0.12));
    }));

  // Also keep a welcoming baby-pink "iglu~uglu house" porch plaque visible in 3rd-person view
  const porchSign = v("iglu~uglu house", 0, 2.35, 10.18, 3.6, "#ffb0c8", "#ffffff");
  porchSign.userData.dynamic = true;

  for (const o of [-7, 6]) {
    (e(o, 2.03, -9.82, 2.5, 1.5, 0.12, 0x674172),
      e(o, 2.03, -9.7, 0.08, 1.55, 0.08, 0xf7c6c7),
      e(o, 2.03, -9.7, 2.6, 0.08, 0.08, 0xf7c6c7));
    for (const t of [-1.55, 1.55]) e(o + t, 2, -9.65, 0.45, 2, 0.13, 0xe8b4cb);
  }
  function D(o, t, i, n = 2.8) {
    (e(o, 0.42, t, n, 0.65, 3.9, 8410686, !0, "wood"),
      e(o, 0.83, t, n + 0.05, 0.3, 3.8, 0xfff0f5),
      e(o, 0.99, t + 0.55, n + 0.08, 0.16, 2.6, i),
      e(o, 1.1, t - 1.25, n - 0.45, 0.25, 0.7, 0xffd6e7),
      e(o, 1.1, t - 1.95, n + 0.15, 1.25, 0.13, 0xd8b4f8));
    for (let x = 0; x < 5; x++)
      e(o, 1.082, t + 0.25 + x * 0.3, n - 0.16, 0.015, 0.025, 0xf7c6c7);
  }
  // Cozy lounge day-bed
  (D(-7, 3, 0xd8b4f8, 3.6),
    // Romantic Double Bed in Master Bedroom (-7.5, -6.5) — Preserved exact coordinates!
    e(-7.5, 0.38, -6.5, 3.2, 0.65, 4.0, 7160641, !0, "wood"),
    e(-7.5, 1.5, -8.45, 3.3, 1.55, 0.25, 5979959, !0, "wood"),
    e(-7.5, 1.5, -8.32, 2.9, 1.25, 0.08, 0xffb6d9),
    e(-7.5, 0.78, -6.5, 3.0, 0.35, 3.75, 0xfff0f6),
    e(-7.5, 0.98, -5.9, 3.05, 0.18, 2.5, 0xffb6d9),
    e(-7.5, 1.05, -7.15, 3.05, 0.08, 0.38, 0xd8b4f8),
    e(-8.3, 1.08, -7.7, 1.15, 0.22, 0.75, 0xffffff),
    e(-6.7, 1.08, -7.7, 1.15, 0.22, 0.75, 0xffffff),
    b(-7.5, 1.18, -7.2, 0.22, 0xff4081),
    e(-9.6, 0.45, -7.8, 0.7, 0.75, 0.7, 7160641, !0, "wood"),
    e(-5.4, 0.45, -7.8, 0.7, 0.75, 0.7, 7160641, !0, "wood"),
    a.light(-9.6, 1.0, -7.8, 0xffb6d9),
    a.light(-5.4, 1.0, -7.8, 0xffb6d9),
    // 2 Wall Photo Frames on Bedroom Wall
    e(-8.7, 2.25, -9.78, 1.35, 1.55, 0.06, 0xf7c6c7),
    e(-6.3, 2.25, -9.78, 1.35, 1.55, 0.06, 0xf7c6c7),
    // Pastel Baby-Pink & Lavender Aesthetic Rugs
    y(-7.5, -3.5, 4.4, 3.2, 0xffb6d9),
    y(-5.5, 7, 5, 2, 0xd8b4f8),
    y(6, 5.6, 5, 3.6, 0xffcde2),
    // Interactive 3D Almirah (Wardrobe)
    e(-3.7, 1.6, -8.0, 2.4, 3.1, 1.4, 6112567, !0, "wood"),
    e(-3.7, 1.6, -7.28, 0.04, 2.8, 0.04, 0xf7c6c7));
  (a.targets.push({
    id: "wardrobe",
    type: "wardrobe",
    name: "Almirah · Change Outfit",
    x: -3.7,
    z: -7.0,
    reach: 6.5,
  }),
    a.light(-7.5, 2.8, -5.5, 0xffdfba));
  for (const o of [-3.9, -3.5]) b(o, 1.5, -7.24, 0.06, 0xf7c6c7);
  e(-8, 0.87, -2.1, 3, 0.18, 1.3, 8937027, !0, "wood");
  for (const o of [-9.2, -6.8]) e(o, 0.43, -2.1, 0.12, 0.85, 1, 7754041);
  (e(-8, 1.08, -2.1, 1, 0.16, 0.65, 0xffb6d9),
    e(-8.8, 1.2, -2.2, 0.18, 0.5, 0.18, 0xd8b4f8),
    b(-8.8, 1.5, -2.2, 0.27, 0xffcde2));

  // Bedroom Couple Memory Photo Frames
  const pf1Mesh = new B(
    new J(1.2, 1.4),
    createPhotoTexture("iglu ❤️ uglu", "Happy 2nd Month!", "💑"),
  );
  pf1Mesh.position.set(-8.7, 2.25, -9.74);
  d.add(pf1Mesh);
  const pf2Mesh = new B(
    new J(1.2, 1.4),
    createPhotoTexture("2 Months of Love", "Forever & Always 💖", "✨"),
  );
  pf2Mesh.position.set(-6.3, 2.25, -9.74);
  d.add(pf2Mesh);

  for (let o = 0; o < 5; o++)
    e(-10.6, 1 + o * 0.33, -4, 0.45, 0.14, 2.3, 9923917);
  for (let o = 0; o < 12; o++)
    e(
      -10.25,
      1.7,
      -4.9 + o * 0.16,
      0.25,
      0.55,
      0.12,
      [0xffb6d9, 0xd8b4f8, 0xf7c6c7][o % 3],
    );
  for (const [o, t] of [
    [-2.7, -5],
    [-3, 7],
    [9, 7],
    [10, -8],
  ])
    m(o, t);

  // Kitchen & Dining Area
  (e(6.7, 0.55, -9, 6.5, 1.1, 1.2, 0xd8b4f8, !0),
    e(6.7, 1.16, -9, 6.7, 0.16, 1.35, 0xfff0f5));
  for (const o of [4.2, 5.6, 7, 8.4, 9.6])
    e(o, 0.65, -8.33, 0.04, 0.8, 0.04, 0xf7c6c7);
  (e(4.7, 1.26, -9, 1.2, 0.06, 0.8, 7904154),
    e(4.7, 1.3, -9, 0.9, 0.03, 0.55, 3562332),
    l(4.7, 1.55, -9.4, 0.045, 0.045, 0.5, 11123117),
    e(8, 1.28, -9, 1.5, 0.06, 0.9, 3884353));
  for (const o of [7.7, 8.3])
    (l(o, 1.34, -9, 0.2, 0.2, 0.08, 0xffb6d9),
      l(o, 1.45, -9, 0.16, 0.18, 0.2, 0xd8b4f8));
  (e(10, 1.35, -5.5, 1.3, 2.7, 1.5, 0xffe6f2, !0),
    e(10, 1.6, -4.71, 1.25, 0.045, 0.03, 0xf7c6c7),
    e(9.6, 1.8, -4.65, 0.05, 0.7, 0.08, 0xd8b4f8),
    e(5, 0.88, -4.5, 2.5, 0.16, 1.8, 10319441, !0, "wood"));
  for (const o of [4, 6])
    for (const t of [-5.1, -3.9]) e(o, 0.43, t, 0.12, 0.85, 0.12, 10319441);
  l(5, 1.05, -4.5, 0.4, 0.3, 0.13, 0xf7c6c7);
  for (let o = 0; o < 4; o++)
    b(
      5 + Math.sin(o * 2) * 0.2,
      1.2,
      -4.5 + Math.cos(o * 2) * 0.2,
      0.16,
      0xff80ab,
    );
  for (const [o, t] of [
    [4, -3],
    [6, -3],
  ])
    (e(o, 0.45, t, 0.7, 0.15, 0.7, 0xd8b4f8, !0),
      e(o, 0.85, t + 0.3, 0.7, 0.8, 0.12, 0xffb6d9));
  (e(8, 0.42, -2.1, 1.7, 0.8, 1.3, 11371355, !0, "wood"),
    e(3.2, 0.75, -7, 1.3, 1.4, 0.7, 10451022, !0),
    e(3.2, 1.5, -7, 1.4, 0.12, 0.8, 0xf7c6c7),
    // Cozy Living Room Sofa & TV Lounge
    e(7.6, 0.5, 1.5, 4, 0.75, 1.5, 0xd8b4f8, !0),
    e(7.6, 1.12, 1, 4, 1.2, 0.35, 0xc49ae8));
  for (const o of [5.8, 9.4]) e(o, 0.83, 1.6, 0.4, 0.8, 1.6, 0xc49ae8);
  for (const o of [6.5, 8.3]) e(o, 0.93, 1.55, 1.3, 0.18, 1.1, 0xffcde2);
  (e(6.4, 1.27, 1.4, 0.65, 0.55, 0.18, 0xff80ab),
    e(6, 0.42, 5, 2.7, 0.2, 1.6, 10053705, !0, "wood"));
  for (const o of [5, 7])
    for (const t of [4.5, 5.5]) e(o, 0.22, t, 0.12, 0.42, 0.12, 7163446);
  (l(6, 0.6, 5, 0.25, 0.3, 0.15, 0xffb6d9),
    e(9.8, 0.6, 7.8, 1.2, 1.2, 2, 9857097, !0, "wood"),
    e(9.8, 1.65, 7.8, 0.15, 1.15, 1.9, 2703168),
    e(9.69, 1.65, 7.8, 0.02, 0.94, 1.65, 0xff80ab),
    // Romantic Candlelit Anniversary Shelf (replaces old Diwali mandir)
    e(3.4, 0.8, 8.7, 1.7, 1.6, 1.1, 0xffe6f2, !0),
    e(3.4, 1.68, 8.7, 1.85, 0.14, 1.2, 0xf7c6c7),
    e(-3.2, 0.85, 1.5, 1.7, 1.7, 0.8, 10450511, !0, "wood"),
    e(-3.2, 2.05, 1.32, 1.25, 1.3, 0.08, 0xf7c6c7),
    e(-9.5, 0.8, 8.3, 2, 1.6, 1, 0xe8d7ff, !0),
    l(-9.5, 1.66, 8.3, 0.4, 0.25, 0.17, 0xffb6d9),
    e(-10.5, 1.3, 6.7, 0.2, 2.6, 2.1, 0xd8b4f8),
    e(-10, 0.35, 6.3, 0.6, 0.6, 0.8, 0xffcde2));

  // Soft Glowing "Happy 2nd Month Anniversary ❤️" Wall Decor (Interior & Exterior)
  const livingWallDecor = createAnniversaryWallDecor(
    "Happy 2nd Month Anniversary ❤️",
    "iglu ❤️ uglu • Two Months of Magic",
    3.1,
    0.92,
  );
  livingWallDecor.position.set(3.4, 2.25, 8.92);
  d.add(livingWallDecor);

  const bedroomWallDecor = createAnniversaryWallDecor(
    "Happy 2nd Month Anniversary ❤️",
    "Forever Yours • Cozy Love Nest",
    2.6,
    0.78,
  );
  bedroomWallDecor.position.set(-7.5, 2.7, -9.75);
  d.add(bedroomWallDecor);

  const exteriorWallDecor = createAnniversaryWallDecor(
    "Happy 2nd Month Anniversary ❤️",
    "✨ Step Outside to Celebration Pawrtyy ✨",
    3.2,
    0.85,
  );
  exteriorWallDecor.position.set(-4.2, 2.05, 10.22);
  d.add(exteriorWallDecor);

  // Room Floor Labels
  for (const [o, t, i] of [
    ["IGLU & UGLU BEDROOM", -5.5, -5],
    ["COZY KITCHEN", 6, -6],
    ["MEMORY LOUNGE", -5, 5],
    ["LIVING ROOM", 6, 7.3],
  ]) {
    const n = v(o, t, 0.14, i, 2.3, "#ffdfec", "#6b2d5c");
    n.rotation.x = -Math.PI / 2;
  }

  // Spawn cozy partner companion avatar in bedroom for couple interactions
  const isGirlPlayer = localStorage.getItem("couple_player_role") === "girl";
  const compRole = isGirlPlayer ? "man" : "girl";
  const compColor = isGirlPlayer ? 2039583 : 16756941;
  const compStyle = isGirlPlayer ? "sherwani" : "pink_lehenga";
  const compPerson = a.person(-5.5, -4.5, compColor, compRole, compStyle);
  compPerson.group.rotation.y = -Math.PI / 3;
  a.companion = compPerson;
  a.targets.push({
    id: "companion",
    name: isGirlPlayer ? "Iglu se baat karo 💖" : "Uglu se baat karo 💖",
    x: -5.5,
    z: -4.5,
    reach: 2.0,
  });

  // House Gate Exit -> Celebration Pawrtyy Trigger (ONLY gate exit prompt)
  a.targets.push({
    id: "gate",
    type: "portal",
    destination: "celebration",
    name: "go to celebration pawrtyy",
    x: 0,
    z: 13.4,
    reach: 2.2,
  });

  // Exterior Porch Pillars (Rose-Gold & Pastel Trim) & Front Gate
  for (const o of [-9.5, 9.5])
    (m(o, 11.6, 1.3), l(o, 1.6, 11.5, 0.09, 0.09, 3.2, 0xf7c6c7));
  (e(-6.5, 0.5, 14, 9, 0.9, 0.2, 0xe8b4cb, !0),
    e(6.5, 0.5, 14, 9, 0.9, 0.2, 0xe8b4cb, !0),
    e(-1.6, 0.9, 14, 0.14, 1.8, 0.22, 0xf7c6c7),
    e(1.6, 0.9, 14, 0.14, 1.8, 0.22, 0xf7c6c7));

  // Warm Rose-Gold & Pastel Fairy Lights (Exterior Facade, Gate Arch & Interior)
  const fairyGroup = new P();
  d.add(fairyGroup);
  const fairyBuilder = A(fairyGroup);
  const fairyBulbs = [];
  const fairyPalette = [0xffb6d9, 0xf7c6c7, 0xd8b4f8, 0xffe0b5];

  // Exterior porch fairy light swag
  for (let i = 0; i < 26; i++) {
    const tNorm = i / 25;
    const fx = -9.5 + tNorm * 19.0;
    const fy = 2.65 - Math.abs(Math.sin(tNorm * Math.PI * 3)) * 0.42;
    const bulb = fairyBuilder.light(fx, fy, 10.25, fairyPalette[i % fairyPalette.length]);
    bulb.userData.dynamic = true;
    fairyBulbs.push(bulb);
  }
  // Front gate arch fairy lights
  for (let i = 0; i <= 8; i++) {
    const tNorm = i / 8;
    const fx = -1.6 + tNorm * 3.2;
    const fy = 1.9 + Math.sin(tNorm * Math.PI) * 0.45;
    const bulb = fairyBuilder.light(fx, fy, 14.0, fairyPalette[i % fairyPalette.length]);
    bulb.userData.dynamic = true;
    fairyBulbs.push(bulb);
  }
  // Bedroom & Living Room warm interior fairy lights
  for (let i = 0; i < 10; i++) {
    const bx = -9.4 + i * 0.72;
    const b1 = fairyBuilder.light(bx, 2.75 - Math.sin((i / 9) * Math.PI) * 0.25, -9.68, fairyPalette[i % fairyPalette.length]);
    b1.userData.dynamic = true;
    fairyBulbs.push(b1);
    const lx = 2.6 + i * 0.72;
    const b2 = fairyBuilder.light(lx, 2.75 - Math.sin((i / 9) * Math.PI) * 0.25, 9.68, fairyPalette[(i + 1) % fairyPalette.length]);
    b2.userData.dynamic = true;
    fairyBulbs.push(b2);
  }

  // Soft warm ambient glow inside the living hall & bedroom
  const warmHallLight = new PointLight(0xffcde2, 1.2, 16, 1.5);
  warmHallLight.position.set(0, 2.8, 3);
  d.add(warmHallLight);

  // Floating Heart Balloons (Bedroom, Living Room, Exterior Gate)
  const balloons = [
    createHeartBalloon(d, -2.2, 2.2, 13.4, 0xff80ab, 1.3),
    createHeartBalloon(d, -2.6, 2.5, 13.2, 0xd8b4f8, 1.5),
    createHeartBalloon(d, 2.2, 2.2, 13.4, 0xffb6d9, 1.3),
    createHeartBalloon(d, 2.6, 2.5, 13.2, 0xd8b4f8, 1.5),
    createHeartBalloon(d, -9.8, 2.15, -5.2, 0xff80ab, 1.2),
    createHeartBalloon(d, -9.4, 2.45, -5.6, 0xd8b4f8, 1.4),
    createHeartBalloon(d, -5.0, 2.2, -9.1, 0xffb6d9, 1.3),
    createHeartBalloon(d, 8.8, 2.2, 4.6, 0xff80ab, 1.3),
    createHeartBalloon(d, 9.2, 2.45, 4.2, 0xd8b4f8, 1.5),
  ];

  // Rose Petal Paths (Bedroom doorway -> double bed, and Living hall -> front gate)
  const petalColors = [0xff4081, 0xff80ab, 0xffb6d9, 0xd8b4f8];
  let pIdx = 0;
  // Path through porch & front yard to gate
  for (let pz = 5.5; pz <= 13.3; pz += 0.55) {
    for (const side of [-0.65, 0.65]) {
      addRosePetal(
        a,
        side + Math.sin(pz * 2.1 + side) * 0.16,
        pz > 10 ? 0.12 : 0.095,
        pz,
        pz * 0.9 + side,
        petalColors[pIdx++ % petalColors.length],
      );
    }
  }
  // Path inside bedroom toward double bed
  for (let px = -3.8; px >= -7.4; px -= 0.55) {
    const pz = -1.6 + (px + 3.8) * 0.72;
    for (const off of [-0.35, 0.35]) {
      addRosePetal(
        a,
        px,
        0.055,
        pz + off + Math.cos(px * 3) * 0.1,
        px * 1.1 + off,
        petalColors[pIdx++ % petalColors.length],
      );
    }
  }

  const baseUpdate = a.update;
  const e0 = p0(a);
  a.update = (o, t) => {
    baseUpdate(o, t);
    e0.update(o);
    for (const balloon of balloons) {
      balloon.position.y =
        balloon.userData.baseY +
        Math.sin(t * 1.5 + balloon.userData.phase) * 0.14;
      balloon.rotation.y = Math.sin(t * 0.8 + balloon.userData.phase) * 0.15;
    }
    fairyBulbs.forEach((bulb, idx) => {
      bulb.scale.setScalar(0.88 + Math.sin(t * 2.8 + idx * 0.6) * 0.16);
    });
  };

  return (F(s), F(a), a);
}
export { M0 as build };
