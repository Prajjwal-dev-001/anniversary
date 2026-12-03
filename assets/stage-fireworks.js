import {
  a as Mesh,
  G as Group,
  P as Points,
  j as BufferGeometry,
  k as Float32BufferAttribute,
  q as PointsMaterial,
  m as Color,
  A as AdditiveBlending,
  f as CanvasTexture,
  g as SRGBColorSpace,
  h as SpriteMaterial,
  i as Sprite,
  n as PlaneGeometry,
  M as MeshBasicMaterial,
  D as DoubleSide,
  r as LinearFilter,
} from "./world-opFD36TP.js";

/**
 * Stage metadata for Stages 1 to 6:
 * - title: Stage label
 * - crackerText: Exact glowing text displayed in sky cracker
 * - shape: Parametric silhouette type ("opposite" | "handshake" | "hug" | "one_sided" | "mutual_gaze" | "trust_hug")
 * - palette: Array of hex colors for 3D particle burst
 * - sashColors: Array of hex colors for side cannon sash/ribbon blasts
 * - sparkle: Whether to add bright white/gold glitter glints to sash blasts
 */
export const STAGE_CONFIGS = [
  {
    stage: 1,
    title: "how we met",
    crackerText: "how we met",
    shape: "opposite",
    palette: [0xffffff, 0xe0f2fe, 0xffd6e7],
    sashColors: [0xffffff, 0xf8fafc, 0xe2e8f0, 0xfffbeb],
    sparkle: true,
    djColor: 0xe0f2fe,
  },
  {
    stage: 2,
    title: "initial time spend",
    crackerText: "initial time spend",
    shape: "handshake",
    palette: [0x4ade80, 0x86efac, 0xffffff],
    sashColors: [0x22c55e, 0x4ade80, 0x86efac, 0xffffff],
    sparkle: false,
    djColor: 0x4ade80,
  },
  {
    stage: 3,
    title: "for eachother",
    crackerText: "for eachother",
    shape: "hug",
    palette: [0x34d399, 0x6ee7b7, 0xfffbeb],
    sashColors: [0x10b981, 0x22c55e, 0x6ee7b7, 0xffffff],
    sparkle: true,
    djColor: 0x34d399,
  },
  {
    stage: 4,
    title: "how i fallen for uh",
    crackerText: "how i fallen for uh",
    shape: "one_sided",
    palette: [0xff2a55, 0xff4d6d, 0xffb6d9],
    sashColors: [0xef4444, 0xf43f5e, 0xfb7185, 0xffe4e6],
    sparkle: true,
    djColor: 0xf43f5e,
  },
  {
    stage: 5,
    title: "the day of proposal",
    crackerText: "the day of proposal",
    shape: "mutual_gaze",
    palette: [0xffb6d9, 0xff2a55, 0x60a5fa],
    sashColors: [0xffb6d9, 0xff69b4, 0xef4444, 0x60a5fa, 0x93c5fd],
    sparkle: true,
    djColor: 0xff80ab,
  },
  {
    stage: 6,
    title: "the art of trusting and bond of love",
    crackerText: "the art of trusting and bond of love",
    shape: "symmetrical_heart",
    palette: [0x60a5fa, 0xffb6d9, 0xf43f5e],
    sashColors: [0x3b82f6, 0x60a5fa, 0xffb6d9, 0xff80ab, 0xef4444],
    sparkle: true,
    djColor: 0x93c5fd,
  },
];

// ----------------------------------------------------------------------------
// Delicate Radial Sparkle Dot Texture (Replaces Ugly Blocky Square Points)
// ----------------------------------------------------------------------------
let cachedSparkleDotTex = null;
export function getSparkleDotTexture() {
  if (cachedSparkleDotTex) return cachedSparkleDotTex;
  const cvs = document.createElement("canvas");
  cvs.width = 64;
  cvs.height = 64;
  const ctx = cvs.getContext("2d");
  ctx.clearRect(0, 0, 64, 64);

  const rg = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  rg.addColorStop(0.0, "rgba(255, 255, 255, 1.0)");
  rg.addColorStop(0.28, "rgba(255, 240, 250, 0.85)");
  rg.addColorStop(0.65, "rgba(255, 190, 230, 0.25)");
  rg.addColorStop(1.0, "rgba(255, 255, 255, 0.0)");
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, 64, 64);

  // Subtle 4-point star glint
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.beginPath();
  ctx.ellipse(32, 32, 22, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(32, 32, 2.2, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  cachedSparkleDotTex = new CanvasTexture(cvs);
  cachedSparkleDotTex.colorSpace = SRGBColorSpace;
  cachedSparkleDotTex.minFilter = LinearFilter;
  cachedSparkleDotTex.generateMipmaps = false;
  cachedSparkleDotTex.needsUpdate = true;
  return cachedSparkleDotTex;
}

// ----------------------------------------------------------------------------
// Delicate Surrounding Sparkle Ring / Halo Generator (No Coarse Blocky Outlines)
// ----------------------------------------------------------------------------
function generateDelicateSparkles(shape, count = 170) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const layer = i % 3;
    const zJitter = (Math.random() - 0.5) * 0.9;
    if (shape === "symmetrical_heart" || shape === "mutual_gaze" || shape === "one_sided") {
      // Soft glowing delicate heart constellation shimmer behind emblem
      const hx = Math.sin(t) ** 3;
      const hy =
        (13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t)) /
        16;
      const scale = 4.6 + layer * 1.45;
      pts.push({ x: hx * scale * 1.12, y: hy * scale + 0.55, z: zJitter });
    } else {
      // Delicate radial floral firework twinkle crown
      const petal = 1 + 0.16 * Math.sin(t * 8);
      const r = (4.2 + layer * 1.55) * petal;
      pts.push({
        x: Math.cos(t) * r * 1.25,
        y: Math.sin(t) * r * 0.8 + 0.4,
        z: zJitter,
      });
    }
  }
  return pts;
}

// ----------------------------------------------------------------------------
// Crisp Glowing CanvasTexture Silhouette + Normal-Font Text Sprite
// ----------------------------------------------------------------------------
function drawCanvasFigure(ctx, x, y, facing, color, hasDress = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Head
  ctx.beginPath();
  ctx.arc(0, -56, 17, 0, Math.PI * 2);
  ctx.fill();

  // Facing nose/profile cue so direction is unmistakable
  ctx.beginPath();
  ctx.arc(facing * 15, -56, 5, 0, Math.PI * 2);
  ctx.fill();

  // Torso / dress
  ctx.beginPath();
  if (hasDress) {
    ctx.moveTo(-14, -36);
    ctx.lineTo(14, -36);
    ctx.lineTo(25, 20);
    ctx.lineTo(-25, 20);
  } else {
    ctx.roundRect ? ctx.roundRect(-14, -36, 28, 52, 8) : ctx.rect(-14, -36, 28, 52);
  }
  ctx.closePath();
  ctx.fill();

  // Legs
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-8, 18);
  ctx.lineTo(-10, 56);
  ctx.moveTo(8, 18);
  ctx.lineTo(10, 56);
  ctx.stroke();

  // Subtle outstretched arm when facing partner
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(facing * 10, -24);
  ctx.lineTo(facing * 32, -16);
  ctx.stroke();

  ctx.restore();
}

const spriteTexCache = new Map();

function getStageCrackerSpriteTexture(cfg) {
  if (spriteTexCache.has(cfg.stage)) return spriteTexCache.get(cfg.stage);

  const cvs = document.createElement("canvas");
  cvs.width = 1280;
  cvs.height = 560;
  const ctx = cvs.getContext("2d");
  ctx.clearRect(0, 0, cvs.width, cvs.height);

  // Soft radial sky glow
  const glowColor =
    cfg.stage === 4 || cfg.stage === 5
      ? "rgba(255, 64, 129, 0.34)"
      : cfg.stage === 2 || cfg.stage === 3
        ? "rgba(74, 222, 128, 0.28)"
        : cfg.stage === 6
          ? "rgba(96, 165, 250, 0.32)"
          : "rgba(224, 242, 254, 0.32)";
  const rg = ctx.createRadialGradient(640, 220, 40, 640, 220, 460);
  rg.addColorStop(0, glowColor);
  rg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, 1280, 560);

  // Draw crisp glowing silhouette emblem in upper center (y ~ 200)
  ctx.save();
  ctx.shadowBlur = 22;

  if (cfg.shape === "opposite") {
    // Stage 1: Boy & Girl standing facing opposite directions
    ctx.shadowColor = "#e0f2fe";
    drawCanvasFigure(ctx, 520, 210, -1, "#e0f2fe", false); // Boy looking left
    ctx.shadowColor = "#ffb6d9";
    drawCanvasFigure(ctx, 760, 210, 1, "#ffd6e7", true); // Girl looking right
    // Subtle sparkling divider
    ctx.strokeStyle = "rgba(255,255,255,0.6)";
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(640, 145);
    ctx.lineTo(640, 265);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (cfg.shape === "handshake") {
    // Stage 2: Handshake shape
    ctx.shadowColor = "#4ade80";
    ctx.strokeStyle = "#d1fae5";
    ctx.fillStyle = "#86efac";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    // Left & right arms meeting in clasp
    ctx.beginPath();
    ctx.moveTo(450, 195);
    ctx.lineTo(585, 210);
    ctx.moveTo(830, 195);
    ctx.lineTo(695, 210);
    ctx.stroke();
    // Clasped hands oval + fingers
    ctx.beginPath();
    ctx.ellipse(640, 212, 62, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    for (let f = -18; f <= 18; f += 12) {
      ctx.beginPath();
      ctx.moveTo(615, 200 + f);
      ctx.lineTo(665, 205 + f);
      ctx.stroke();
    }
    // Radiating warm lines
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 4;
    for (let a = -0.8; a <= 0.8; a += 0.4) {
      ctx.beginPath();
      ctx.moveTo(640 + Math.sin(a) * 80, 155 - Math.cos(a) * 15);
      ctx.lineTo(640 + Math.sin(a) * 105, 130 - Math.cos(a) * 20);
      ctx.stroke();
    }
  } else if (cfg.shape === "hug" || cfg.shape === "trust_hug") {
    // Stage 3 & Stage 6: Glowing Hug silhouette
    const leftCol = cfg.stage === 6 ? "#93c5fd" : "#86efac";
    const rightCol = cfg.stage === 6 ? "#ffb6d9" : "#ffffff";
    ctx.shadowColor = cfg.stage === 6 ? "#ff80ab" : "#4ade80";

    // Two embracing figures leaning closely together
    drawCanvasFigure(ctx, 608, 212, 1, leftCol, false);
    drawCanvasFigure(ctx, 672, 212, -1, rightCol, true);

    // Surrounding warm heart outline
    ctx.strokeStyle = "#a7f3d0";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(640, 285);
    ctx.bezierCurveTo(500, 190, 535, 95, 640, 150);
    ctx.bezierCurveTo(745, 95, 780, 190, 640, 285);
    ctx.stroke();
  } else if (cfg.shape === "symmetrical_heart") {
    // Stage 6: Clean Symmetrical Glowing Heart Artwork
    ctx.shadowColor = "#ff4d6d";
    ctx.shadowBlur = 32;
    const hg = ctx.createRadialGradient(640, 185, 18, 640, 195, 115);
    hg.addColorStop(0, "#ffe4f2");
    hg.addColorStop(0.55, "#ff69b4");
    hg.addColorStop(1, "#e11d48");
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(640, 282);
    ctx.bezierCurveTo(490, 190, 520, 72, 640, 138);
    ctx.bezierCurveTo(760, 72, 790, 190, 640, 282);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#93c5fd";
    ctx.lineWidth = 5;
    ctx.stroke();

    // Inner twin sparkles
    ctx.fillStyle = "#ffffff";
    ctx.font = "34px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✨ 💖 ✨", 640, 196);
  } else if (cfg.shape === "one_sided") {
    // Stage 4: Boy looking lovingly toward Girl while Girl looks opposite direction
    ctx.shadowColor = "#ff4d6d";
    drawCanvasFigure(ctx, 540, 212, 1, "#ffe4e6", false); // Boy looking right -> toward Girl
    drawCanvasFigure(ctx, 740, 212, 1, "#ffb6d9", true); // Girl looking right -> away!
    // Floating admiring hearts from Boy toward Girl
    ctx.fillStyle = "#ff2a55";
    ctx.font = "34px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("❤️", 615, 160);
    ctx.font = "24px sans-serif";
    ctx.fillText("💖", 655, 145);
  } else if (cfg.shape === "mutual_gaze") {
    // Stage 5: Boy and Girl looking directly at each other
    ctx.shadowColor = "#ff80ab";
    drawCanvasFigure(ctx, 555, 212, 1, "#93c5fd", false); // Boy looking right
    drawCanvasFigure(ctx, 725, 212, -1, "#ffb6d9", true); // Girl looking left
    // Glowing diamond heart spark between their eyes
    ctx.fillStyle = "#ff2a55";
    ctx.font = "42px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("💍", 640, 150);
    ctx.fillText("❤️", 640, 200);
  }
  ctx.restore();

  // Dark High-Contrast Rounded Pill Backing + Crisp Bold Text inside every cracker
  ctx.save();
  const label = cfg.crackerText;
  ctx.font = "bold 48px 'Segoe UI', system-ui, -apple-system, sans-serif";
  const textMetrics = ctx.measureText(label);
  const pillW = Math.min(1160, Math.max(460, textMetrics.width + 110));
  const pillH = 90;
  const pillX = 640 - pillW / 2;
  const pillY = 412 - pillH / 2;
  const accentBorder =
    cfg.stage === 4 || cfg.stage === 5
      ? "#ff4d6d"
      : cfg.stage === 2 || cfg.stage === 3
        ? "#4ade80"
        : cfg.stage === 6
          ? "#93c5fd"
          : "#e0f2fe";

  ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
  ctx.shadowBlur = 22;
  ctx.fillStyle = "rgba(14, 4, 24, 0.9)";
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(pillX, pillY, pillW, pillH, 45);
  } else {
    ctx.rect(pillX, pillY, pillW, pillH);
  }
  ctx.fill();
  ctx.shadowBlur = 14;
  ctx.shadowColor = accentBorder;
  ctx.strokeStyle = accentBorder;
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = accentBorder;
  ctx.shadowBlur = 16;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(label, 640, 412, 1100);
  ctx.restore();

  const tex = new CanvasTexture(cvs);
  tex.colorSpace = SRGBColorSpace;
  tex.minFilter = LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  spriteTexCache.set(cfg.stage, tex);
  return tex;
}

/**
 * Spawns delicate twinkling circular sparkles + crisp centered CanvasTexture firework
 * (zero coarse square pixel outlines).
 */
export function launchStageSkyCracker(scene, cfg, worldPos, activeEffectsList) {
  const offsets = generateDelicateSparkles(cfg.shape, 170);
  const count = offsets.length;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = cfg.palette.map((c) => new Color(c));

  for (let i = 0; i < count; i++) {
    positions[i * 3] = worldPos.x;
    positions[i * 3 + 1] = worldPos.y;
    positions[i * 3 + 2] = worldPos.z;
    const col = palette[i % palette.length];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }

  const geom = new BufferGeometry();
  geom.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geom.setAttribute("color", new Float32BufferAttribute(colors, 3));

  const pMat = new PointsMaterial({
    size: 0.34,
    map: getSparkleDotTexture(),
    alphaTest: 0.01,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });

  const points = new Points(geom, pMat);
  points.frustumCulled = false;
  scene.add(points);

  const spriteTex = getStageCrackerSpriteTexture(cfg);
  const sMat = new SpriteMaterial({
    map: spriteTex,
    transparent: true,
    opacity: 0,
    depthTest: false,
    toneMapped: false,
  });
  const sprite = new Sprite(sMat);
  sprite.position.set(worldPos.x, worldPos.y + 0.3, worldPos.z);
  sprite.scale.set(1.0, 0.44, 1);
  sprite.renderOrder = 10;
  scene.add(sprite);

  let age = 0;
  const lifetime = 3.8;

  const fx = {
    update(dt) {
      age += dt;
      if (age < 0.75) {
        const p = Math.min(1, age / 0.75);
        const ease = 1 - Math.pow(1 - p, 3);
        const posAttr = geom.attributes.position;
        for (let i = 0; i < count; i++) {
          const off = offsets[i];
          posAttr.array[i * 3] = worldPos.x + off.x * ease;
          posAttr.array[i * 3 + 1] = worldPos.y + off.y * ease;
          posAttr.array[i * 3 + 2] = worldPos.z + off.z * ease;
        }
        posAttr.needsUpdate = true;

        const wScale = 2.2 + ease * 11.2;
        sprite.scale.set(wScale, wScale * 0.4375, 1);
        sMat.opacity = Math.min(1, age / 0.25);
      } else {
        const posAttr = geom.attributes.position;
        const drift = dt * 0.4;
        for (let i = 0; i < count; i++) {
          posAttr.array[i * 3 + 1] -= drift;
        }
        posAttr.needsUpdate = true;
        sprite.position.y -= drift * 0.45;

        if (age > 2.4) {
          const fade = Math.max(0, 1 - (age - 2.4) / (lifetime - 2.4));
          pMat.opacity = fade;
          sMat.opacity = fade;
        }
      }

      if (age >= lifetime) {
        scene.remove(points);
        scene.remove(sprite);
        geom.dispose();
        pMat.dispose();
        sMat.dispose();
        return false;
      }
      return true;
    },
    dispose() {
      scene.remove(points);
      scene.remove(sprite);
      geom.dispose();
      pMat.dispose();
      sMat.dispose();
    },
  };

  activeEffectsList.push(fx);
  return fx;
}

// ----------------------------------------------------------------------------
// Side 3D Sash / Ribbon Confetti Cannon Blasts
// ----------------------------------------------------------------------------
const sharedRibbonGeom = new PlaneGeometry(0.18, 0.92);
const sharedSparkleGeom = new PlaneGeometry(0.2, 0.2);

export function launchSashRibbonBlast(
  scene,
  { leftOrigin, rightOrigin, colors, sparkle = true },
  activeEffectsList,
) {
  const group = new Group();
  group.userData.dynamic = true;
  scene.add(group);

  const pieces = [];
  const origins = [
    { pos: leftOrigin, dirX: 1 },
    { pos: rightOrigin, dirX: -1 },
  ];

  for (const origin of origins) {
    // 26 fluttering long ribbon sashes per side cannon
    for (let i = 0; i < 26; i++) {
      const col = colors[i % colors.length];
      const mat = new MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.96,
        side: DoubleSide,
        toneMapped: false,
      });
      const mesh = new Mesh(sharedRibbonGeom, mat);
      mesh.position.set(
        origin.pos.x,
        origin.pos.y + (Math.random() - 0.5) * 0.5,
        origin.pos.z + (Math.random() - 0.5) * 0.8,
      );
      group.add(mesh);
      pieces.push({
        mesh,
        mat,
        vx: origin.dirX * (4.5 + Math.random() * 5.2),
        vy: 5.5 + Math.random() * 5.0,
        vz: (Math.random() - 0.5) * 6.5 - 2.0,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: (Math.random() - 0.5) * 8,
        vry: (Math.random() - 0.5) * 9,
        vrz: (Math.random() - 0.5) * 6,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Optional bright sparkle glitter burst
    if (sparkle) {
      for (let i = 0; i < 16; i++) {
        const mat = new MeshBasicMaterial({
          color: i % 2 === 0 ? 0xffffff : 0xffe4b5,
          transparent: true,
          opacity: 1,
          side: DoubleSide,
          blending: AdditiveBlending,
          toneMapped: false,
        });
        const mesh = new Mesh(sharedSparkleGeom, mat);
        mesh.position.set(origin.pos.x, origin.pos.y, origin.pos.z);
        group.add(mesh);
        pieces.push({
          mesh,
          mat,
          vx: origin.dirX * (5.2 + Math.random() * 5.8),
          vy: 6.2 + Math.random() * 5.4,
          vz: (Math.random() - 0.5) * 7.5 - 2.0,
          rx: Math.random() * Math.PI,
          ry: Math.random() * Math.PI,
          rz: Math.random() * Math.PI,
          vrx: 10,
          vry: 12,
          vrz: 9,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  let age = 0;
  const lifetime = 4.6;

  const fx = {
    update(dt) {
      age += dt;
      const drag = Math.pow(0.985, dt * 60);
      for (const p of pieces) {
        p.vx *= drag;
        p.vz *= drag;
        p.vy -= 5.2 * dt; // gentle ribbon gravity
        p.mesh.position.x +=
          (p.vx + Math.sin(age * 6 + p.phase) * 0.85) * dt;
        p.mesh.position.y = Math.max(0.15, p.mesh.position.y + p.vy * dt);
        p.mesh.position.z += p.vz * dt;
        p.mesh.rotation.set(
          p.rx + age * p.vrx,
          p.ry + age * p.vry,
          p.rz + age * p.vrz,
        );
        if (age > 3.2) {
          p.mat.opacity = Math.max(
            0,
            1 - (age - 3.2) / (lifetime - 3.2),
          );
        }
      }

      if (age >= lifetime) {
        scene.remove(group);
        for (const p of pieces) p.mat.dispose();
        return false;
      }
      return true;
    },
    dispose() {
      scene.remove(group);
      for (const p of pieces) p.mat.dispose();
    },
  };

  activeEffectsList.push(fx);
  return fx;
}
