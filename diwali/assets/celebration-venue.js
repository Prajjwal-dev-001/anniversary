import {
  a as Mesh,
  n as PlaneGeometry,
  M as MeshBasicMaterial,
  d as MeshStandardMaterial,
  f as CanvasTexture,
  g as SRGBColorSpace,
  D as DoubleSide,
  G as Group,
  y as createBuilder,
  U as PointLight,
} from "./world-opFD36TP.js";
import { b as batchStatic } from "./environment-Dqc8w8Lp.js";
import { createCrystallineSnowfall } from "./snowflakes.js";
import {
  STAGE_CONFIGS,
  launchStageSkyCracker,
  launchSashRibbonBlast,
} from "./stage-fireworks.js";
import {
  createDreamyClouds,
  createWhiteDoves,
  createFallingWhiteFlowers,
  createFallingHearts,
} from "./stage-atmosphere.js";
import {
  ANNIVERSARY_MEDIA,
  CUSTOM_STAGE_AUDIO_BASES,
  CUSTOM_CAKE_AUDIO_BASE,
  resolveStageAudioUrl,
} from "../anniversary-media.js";
import {
  equipSoulmatesSash,
  createGrandAnniversaryCake,
  createSilverCakeKnife,
  createSkyPhotoSlideshow,
  launchStage7FinaleCracker,
} from "./stage7-finale.js";
import {
  DANCE_STEPS,
  createStage8DanceStage,
  createDanceChoreographer,
} from "./stage8-dance.js";

function createGlowBannerMesh(title, subtitle, width = 10, height = 2.6, borderHex = "#ffb6d9") {
  const cvs = document.createElement("canvas");
  cvs.width = 1024;
  cvs.height = 256;
  const ctx = cvs.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 1024, 256);
  grad.addColorStop(0, "rgba(44, 16, 56, 0.94)");
  grad.addColorStop(0.5, "rgba(74, 24, 72, 0.94)");
  grad.addColorStop(1, "rgba(40, 14, 54, 0.94)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 256);

  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 1008, 240);
  ctx.strokeStyle = "#f7c6c7";
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 988, 220);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "#ff69b4";
  ctx.shadowBlur = 22;
  ctx.fillStyle = "#fff0f7";
  ctx.font = "bold 54px 'Segoe UI', Arial, sans-serif";
  ctx.fillText(title, 512, subtitle ? 96 : 128, 940);

  if (subtitle) {
    ctx.shadowColor = "#d8b4f8";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#f3d6ff";
    ctx.font = "600 30px 'Segoe UI', Arial, sans-serif";
    ctx.fillText(subtitle, 512, 182, 920);
  }

  const tex = new CanvasTexture(cvs);
  tex.colorSpace = SRGBColorSpace;
  const mat = new MeshBasicMaterial({
    map: tex,
    side: DoubleSide,
    toneMapped: false,
  });
  const mesh = new Mesh(new PlaneGeometry(width, height), mat);
  mesh.userData.dynamic = true;
  return mesh;
}

function createHeartBalloon(builder, x, y, z, colorHex, height = 1.6) {
  const g = new Group();
  g.position.set(x, y, z);
  g.userData.dynamic = true;
  g.userData.baseY = y;
  g.userData.phase = x * 0.7 + z * 0.4;

  const b = createBuilder(g);
  const left = b.sphere(-0.14, 0.12, 0, 0.22, colorHex);
  left.scale.set(1.0, 1.08, 0.85);
  const right = b.sphere(0.14, 0.12, 0, 0.22, colorHex);
  right.scale.set(1.0, 1.08, 0.85);
  const bottom = b.cylinder(0, -0.1, 0, 0.24, 0.02, 0.34, colorHex);
  bottom.scale.set(1.1, 1, 0.8);
  b.cylinder(0, -height * 0.5 - 0.15, 0, 0.01, 0.01, height, 0xf7c6c7);

  builder.root.add(g);
  return g;
}

let cachedRedVelvetTex = null;
function getRedVelvetCurtainTexture() {
  if (cachedRedVelvetTex) return cachedRedVelvetTex;
  const cvs = document.createElement("canvas");
  cvs.width = 512;
  cvs.height = 512;
  const ctx = cvs.getContext("2d");

  // Thick, rich pleated Royal Red Velvet folds (10 vertical pleats)
  ctx.fillStyle = "#5c040e";
  ctx.fillRect(0, 0, 512, 512);
  const pleatCount = 10;
  const pw = 512 / pleatCount;
  for (let i = 0; i < pleatCount; i++) {
    const x0 = i * pw;
    const pg = ctx.createLinearGradient(x0, 0, x0 + pw, 0);
    pg.addColorStop(0.0, "#3b0208");
    pg.addColorStop(0.22, "#8f0b1c");
    pg.addColorStop(0.48, "#c81e30");
    pg.addColorStop(0.72, "#8f0b1c");
    pg.addColorStop(1.0, "#360208");
    ctx.fillStyle = pg;
    ctx.fillRect(x0, 0, pw + 1, 512);
  }

  // Subtle vertical velvet lighting sheen
  const sheen = ctx.createLinearGradient(0, 0, 0, 512);
  sheen.addColorStop(0, "rgba(255, 220, 220, 0.14)");
  sheen.addColorStop(0.5, "rgba(0, 0, 0, 0.05)");
  sheen.addColorStop(1, "rgba(20, 0, 4, 0.3)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 512, 512);

  // Ornamental gold border braid along the bottom
  ctx.fillStyle = "#d97706";
  ctx.fillRect(0, 478, 512, 10);
  ctx.fillStyle = "#fbbf24";
  ctx.fillRect(0, 490, 512, 22);

  cachedRedVelvetTex = new CanvasTexture(cvs);
  cachedRedVelvetTex.colorSpace = SRGBColorSpace;
  cachedRedVelvetTex.needsUpdate = true;
  return cachedRedVelvetTex;
}

// Clean Web Audio Synthesizer for Sash/Confetti Cannon Blast SFX
let cannonAudioCtx = null;
function playConfettiCannonSFX() {
  try {
    if (typeof window === "undefined") return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!cannonAudioCtx) cannonAudioCtx = new AC();
    if (cannonAudioCtx.state === "suspended") {
      cannonAudioCtx.resume().catch(() => {});
    }
    const now = cannonAudioCtx.currentTime;

    // 1. Punchy cannon thump (110Hz -> 38Hz)
    const osc = cannonAudioCtx.createOscillator();
    const oscGain = cannonAudioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.18);
    oscGain.gain.setValueAtTime(0.32, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(oscGain);
    oscGain.connect(cannonAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.24);

    // 2. Crisp airburst + sparkling confetti shower noise
    const bufSize = Math.floor(cannonAudioCtx.sampleRate * 0.45);
    const noiseBuf = cannonAudioCtx.createBuffer(1, bufSize, cannonAudioCtx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (cannonAudioCtx.sampleRate * 0.14));
    }
    const noise = cannonAudioCtx.createBufferSource();
    noise.buffer = noiseBuf;
    const filter = cannonAudioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1900, now);
    filter.Q.value = 0.8;
    const nGain = cannonAudioCtx.createGain();
    nGain.gain.setValueAtTime(0.28, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(cannonAudioCtx.destination);
    noise.start(now);
  } catch {}
}

function createSideMusicConsole(root, x, z, cfg) {
  const g = new Group();
  g.position.set(x, 0, z);
  g.rotation.y = -Math.PI / 2; // Face inward toward hall center
  g.userData.dynamic = true;
  const b = createBuilder(g);

  // Grand Stylish Love-Themed Music Console Desk (Larger & No "DJ" Text)
  b.box(0, 0.88, 0, 5.6, 1.75, 1.65, 0x2c123f);
  b.box(0, 1.8, 0, 5.85, 0.16, 1.8, 0xf7c6c7);
  b.box(0, 0.95, 0.85, 5.1, 1.2, 0.06, 0x451b5e);

  // Illuminated Sound Decks & Mixer Panel
  b.cylinder(-1.45, 1.92, 0, 0.48, 0.48, 0.08, cfg.djColor);
  b.cylinder(1.45, 1.92, 0, 0.48, 0.48, 0.08, 0xff80ab);
  b.box(0, 1.92, 0, 1.15, 0.1, 0.8, 0x1a0b26);

  // Grand Speaker Towers Left & Right
  for (const sx of [-3.6, 3.6]) {
    b.box(sx, 1.85, -0.1, 1.5, 3.7, 1.35, 0x1e0e2b);
    b.cylinder(sx, 2.85, 0.58, 0.46, 0.46, 0.1, cfg.djColor);
    b.cylinder(sx, 1.4, 0.58, 0.56, 0.56, 0.1, 0xff80ab);
    b.box(sx, 3.76, -0.1, 1.6, 0.12, 1.45, 0xf7c6c7);
  }

  // Extra rich decor for Stage 5 Proposal setup
  if (cfg.stage === 5) {
    for (const ax of [-3.8, 3.8]) {
      b.cylinder(ax, 2.7, -0.9, 0.14, 0.16, 5.4, 0xffb6d9);
      b.sphere(ax, 5.4, -0.9, 0.3, 0xff2a55);
    }
    b.box(0, 5.4, -0.9, 7.9, 0.28, 0.28, 0xff80ab);
  }

  // Stage Console Signboard (ONLY Stage Name, NO "DJ" text!)
  const sign = createGlowBannerMesh(
    `Stage ${cfg.stage} • ${cfg.title}`,
    "2nd Month Anniversary Celebration 💖",
    6.2,
    1.55,
    "#" + cfg.djColor.toString(16).padStart(6, "0"),
  );
  sign.position.set(0, 4.15, -0.55);
  g.add(sign);

  // 8 Larger Animated Equalizer Bars on Console Front
  const eqBars = [];
  for (let i = 0; i < 8; i++) {
    const bar = b.box(
      -2.1 + i * 0.6,
      0.95,
      0.92,
      0.34,
      1.05,
      0.09,
      i % 2 === 0 ? cfg.djColor : 0xff80ab,
    );
    bar.userData.dynamic = true;
    eqBars.push(bar);
  }

  // Warm Spotlight
  const spot = new PointLight(cfg.djColor, 2.2, 20, 1.3);
  spot.position.set(0, 4.8, 2.0);
  g.add(spot);

  root.add(g);
  return { group: g, eqBars, spot };
}

function createStageCurtainHall(root, builder, cfg, curtainZ, hallCenterZ) {
  const { box, sphere, cylinder } = builder;
  const stageNum = cfg.stage;

  // Hall Floor & Pastel Carpet Pad (Zero empty black ground)
  box(0, -0.02, hallCenterZ, 30, 0.08, 25, 0x3b1e54, false, "tile");
  box(0, 0.03, hallCenterZ, 24, 0.05, 22, 0x452263);
  box(0, 0.06, hallCenterZ, 13.5, 0.05, 19, 0x582972);
  box(0, 0.08, hallCenterZ, 10.2, 0.04, 15.5, 0xffdfec);
  // Central theme-colored aisle runner & floral border trim
  box(0, 0.1, hallCenterZ, 3.8, 0.03, 18.5, 0xffb6d9);
  for (let bz = hallCenterZ - 8.5; bz <= hallCenterZ + 8.5; bz += 2.2) {
    for (const bx of [-2.1, 2.1]) {
      sphere(bx, 0.22, bz, 0.19, cfg.djColor);
      sphere(bx, 0.26, bz + 0.35, 0.14, 0xffffff);
      builder.light(bx, 0.3, bz, cfg.djColor);
    }
  }

  // Lush Side Ground Decor: Blooming Flower Beds, Heart Lamps, Decorative Pillars & Balloon Clusters
  for (const sx of [-11.5, 11.5]) {
    for (const szOff of [-7.0, 7.0]) {
      const fz = hallCenterZ + szOff;
      // Raised pastel planter bed with dense blooming blossoms
      box(sx, 0.25, fz, 4.2, 0.5, 3.8, 0x5e2b7a, true);
      box(sx, 0.52, fz, 4.4, 0.08, 4.0, 0xf7c6c7);
      for (let fx = -1.4; fx <= 1.4; fx += 0.7) {
        for (let fz2 = -1.1; fz2 <= 1.1; fz2 += 0.75) {
          sphere(sx + fx, 0.68, fz + fz2, 0.24, (fx + fz2) > 0 ? cfg.djColor : 0xff80ab);
        }
      }
      // Glowing heart lamp pedestal beside planter
      cylinder(sx - Math.sign(sx) * 2.9, 0.7, fz, 0.18, 0.24, 1.4, 0xf7c6c7);
      sphere(sx - Math.sign(sx) * 2.9, 1.55, fz, 0.28, cfg.djColor);
      builder.light(sx - Math.sign(sx) * 2.9, 1.85, fz, cfg.djColor);
    }
    // Side decorative pavilion columns
    cylinder(sx, 2.4, hallCenterZ, 0.22, 0.26, 4.8, 0xf2d5e5);
    sphere(sx, 4.95, hallCenterZ, 0.36, 0xffb6d9);
    builder.light(sx, 4.7, hallCenterZ, 0xffd6e7);
  }

  // Love-Themed Archway Pillars at Curtain Entrance (z = curtainZ)
  for (const px of [-4.6, 4.6]) {
    box(px, 2.6, curtainZ, 0.78, 5.2, 0.78, 0xf2d5e5, true);
    box(px, 5.25, curtainZ, 1.05, 0.35, 1.05, 0xf7c6c7);
    sphere(px, 5.7, curtainZ, 0.32, cfg.djColor);
    builder.light(px, 4.8, curtainZ + 0.3, 0xffb6d9);
  }
  box(0, 5.2, curtainZ, 10.0, 0.54, 0.88, 0xd8b4f8);

  // Solid Opaque Flanking Wing Partitions so stages stay 100% separated front & back
  for (const wx of [-9.9, 9.9]) {
    box(wx, 2.75, curtainZ, 9.8, 5.5, 0.46, 0x4a040d, true);
    box(wx, 5.55, curtainZ, 9.9, 0.2, 0.56, 0xd97706);
  }

  // Glowing Entrance Arch Sign: "Stage 1" .. "Stage 7"
  const archSign = createGlowBannerMesh(
    `Stage ${stageNum}`,
    cfg.title,
    7.6,
    1.85,
    "#" + cfg.djColor.toString(16).padStart(6, "0"),
  );
  archSign.position.set(0, 6.45, curtainZ);
  root.add(archSign);

  // Side Cannon Towers flanking the entrance just inside the curtain
  for (const cx of [-9.5, 9.5]) {
    cylinder(cx, 0.8, curtainZ - 3.5, 0.32, 0.42, 1.6, 0x451b5e);
    sphere(cx, 1.7, curtainZ - 3.5, 0.36, cfg.djColor);
  }

  // Solid Opaque Pleated Royal Red Velvet Curtain (opacity: 1.0, transparent: false)
  const curtainGroup = new Group();
  curtainGroup.position.set(0, 5.0, curtainZ);
  curtainGroup.userData.dynamic = true;

  const curtainMat = new MeshStandardMaterial({
    map: getRedVelvetCurtainTexture(),
    roughness: 0.76,
    metalness: 0.08,
    transparent: false,
    opacity: 1.0,
    side: DoubleSide,
    depthWrite: true,
  });
  const curtainPlane = new Mesh(new PlaneGeometry(8.9, 4.95), curtainMat);
  curtainPlane.position.set(0, -2.475, 0);
  curtainGroup.add(curtainPlane);

  // Gold valance pelmet + velvet fringe bottom bar
  const cb = createBuilder(curtainGroup);
  cb.box(0, -4.92, 0, 8.95, 0.16, 0.12, 0xfbbf24);
  root.add(curtainGroup);

  // Physical Doorway Collider (blocks walking through locked Stages 2..7 before audio ends)
  const isInitiallyRevealed = stageNum === 1;
  const blocker = { x: 0, z: curtainZ, w: isInitiallyRevealed ? 0 : 9.0, d: 0.7 };
  builder.colliders.push(blocker);

  // Glowing Soft Pathway leading up to this Curtain from South (+Z)
  const pathwayGroup = new Group();
  pathwayGroup.userData.dynamic = true;
  const pb = createBuilder(pathwayGroup);
  const pathStartZ = curtainZ + 11.5;
  const pathLen = 10.5;
  const pathMidZ = curtainZ + 6.0;
  pb.box(0, 0.05, pathMidZ, 4.2, 0.03, pathLen, 0xffb6d9);
  for (let z = curtainZ + 1.5; z <= pathStartZ; z += 1.8) {
    pb.light(-2.0, 0.18, z, cfg.djColor);
    pb.light(2.0, 0.18, z, 0xffb6d9);
  }
  root.add(pathwayGroup);

  // Larger Side Music Console (No "DJ" text)
  const djBooth = createSideMusicConsole(root, 9.8, hallCenterZ, cfg);

  // Stage 1 curtain starts OPEN so archway beckons; Stages 2..7 start CLOSED & OPAQUE
  curtainGroup.visible = !isInitiallyRevealed;
  curtainGroup.scale.y = isInitiallyRevealed ? 0.01 : 1.0;
  pathwayGroup.visible = isInitiallyRevealed;

  return {
    stage: stageNum,
    cfg,
    curtainZ,
    hallCenterZ,
    curtainGroup,
    curtainMat,
    blocker,
    pathwayGroup,
    djBooth,
    revealed: isInitiallyRevealed,
    entered: false,
    revealProgress: isInitiallyRevealed ? 1 : 0,
  };
}

export function build(root) {
  const builder = createBuilder(root);
  const { box, sphere, cylinder, plant } = builder;

  builder.bounds = { minX: -28, maxX: 28, minZ: -208, maxZ: 34 };
  builder.spawn = { x: 0, z: 24 };
  builder.camera = { radius: 19, pitch: 0.68, yaw: 0 };

  // Continuous Open-Sky Twilight Ground Plane (extended through Stage 8 Dance Floor)
  box(0, -0.35, -86, 120, 0.5, 272, 0x221332);
  box(0, -0.05, -86, 56, 0.1, 246, 0x2f1a45, false, "tile");

  // Entrance Promenade (z = 12..32) & Lush Flanking Garden Beds
  box(0, 0.0, 22, 30, 0.04, 21, 0x3b1e54);
  box(0, 0.02, 22, 5.4, 0.04, 20, 0xe89eb8);
  box(0, 0.03, 22, 4.4, 0.04, 20, 0xffc6df);
  for (const sx of [-9.5, 9.5]) {
    for (const sz of [17.5, 25.5]) {
      box(sx, 0.25, sz, 4.2, 0.5, 3.8, 0x5e2b7a, true);
      box(sx, 0.52, sz, 4.4, 0.08, 4.0, 0xf7c6c7);
      for (let fx = -1.4; fx <= 1.4; fx += 0.7) {
        for (let fz = -1.1; fz <= 1.1; fz += 0.75) {
          sphere(sx + fx, 0.68, sz + fz, 0.24, (fx + fz) > 0 ? 0xff80ab : 0xd8b4f8);
        }
      }
      cylinder(sx - Math.sign(sx) * 2.8, 0.7, sz, 0.16, 0.22, 1.4, 0xf7c6c7);
      sphere(sx - Math.sign(sx) * 2.8, 1.55, sz, 0.26, 0xffb6d9);
      builder.light(sx - Math.sign(sx) * 2.8, 1.85, sz, 0xffb6d9);
    }
  }
  for (let z = 13; z <= 30; z += 1.6) {
    for (const side of [-2.35, 2.35]) {
      const petal = box(
        side + Math.sin(z * 1.7) * 0.2,
        0.055,
        z,
        0.26,
        0.02,
        0.18,
        Math.abs(Math.round(z)) % 2 === 0 ? 0xff7aa8 : 0xd8b4f8,
      );
      petal.rotation.y = z * 0.8;
    }
  }

  // Grand Southern Entrance Archway & Return Gate to iglu~uglu house
  for (const x of [-4.2, 4.2]) {
    box(x, 2.4, 29.5, 0.65, 4.8, 0.65, 0xf2d5e5, true);
    box(x, 4.9, 29.5, 0.9, 0.3, 0.9, 0xf7c6c7);
    builder.light(x, 4.6, 29.5, 0xffb6d9);
  }
  box(0, 4.85, 29.5, 9.2, 0.45, 0.75, 0xd8b4f8);
  const entranceBanner = createGlowBannerMesh(
    "💖 2ND MONTH ANNIVERSARY • PAWRTYY 💖",
    "Walk North to Begin Stage 1 • how we met",
    8.2,
    1.95,
  );
  entranceBanner.position.set(0, 6.0, 29.5);
  root.add(entranceBanner);

  builder.targets.push({
    id: "home-gate",
    type: "portal",
    destination: "home",
    name: "← Back to iglu~uglu house",
    x: 0,
    z: 30,
    reach: 2.6,
  });

  // Fairy Light Poles flanking the corridor (all the way through Stage 7 & 8)
  const fairyBulbs = [];
  for (let z = 22; z >= -196; z -= 13) {
    for (const x of [-12.5, 12.5]) {
      cylinder(x, 2.1, z, 0.09, 0.13, 4.2, 0xf7c6c7);
      const bulb = sphere(x, 4.25, z, 0.22, 0xffd6e7);
      bulb.userData.dynamic = true;
      fairyBulbs.push(bulb);
      plant(x + Math.sign(x) * 2.2, z, 1.15);
    }
  }

  // Build 6 Sequential Curtain Halls (Stages 1 to 6)
  const halls = STAGE_CONFIGS.map((cfg, idx) => {
    const curtainZ = 12 - idx * 26;
    const hallCenterZ = curtainZ - 12;
    return createStageCurtainHall(root, builder, cfg, curtainZ, hallCenterZ);
  });

  // Stage 7 — Final Curtain & Grand Anniversary Finale (curtainZ = -144, hallCenterZ = -156)
  const stage7Cfg = {
    stage: 7,
    title: "Grand Anniversary Finale 💖",
    djColor: 0xff69b4,
    sashColors: [0x3b82f6, 0x60a5fa, 0xffb6d9, 0xff80ab, 0xef4444],
    sparkle: true,
  };
  const stage7Hall = createStageCurtainHall(root, builder, stage7Cfg, -144, -156);
  // Richer Stage 7 Open-Sky Romantic Cafe around the Cake (Tables, Chairs, Fairy Canopies & Floral Arches)
  box(0, 0.04, -157, 28, 0.08, 26, 0x3f1b58);
  box(0, 0.09, -157, 22, 0.06, 22, 0x52246a);
  box(0, 0.13, -157, 17, 0.05, 19, 0xffb6d9);

  // Cozy Candlelit Cafe Tables & Chairs on Left & Right of Cake Terrace
  for (const cx of [-6.8, 6.8]) {
    for (const cz of [-151.5, -162.5]) {
      // Cafe Table + Lace Top + Rose Vase + Warm Candle
      cylinder(cx, 0.52, cz, 0.09, 0.12, 1.0, 0xf7c6c7);
      cylinder(cx, 1.04, cz, 0.88, 0.88, 0.08, 0xfff0f7);
      cylinder(cx, 1.24, cz, 0.09, 0.07, 0.32, 0xd8b4f8);
      sphere(cx, 1.44, cz, 0.16, 0xff4081);
      builder.light(cx, 1.55, cz, 0xffb6d9);
      // Pair of cozy pastel cafe chairs facing table
      for (const chz of [cz - 1.15, cz + 1.15]) {
        cylinder(cx, 0.32, chz, 0.3, 0.3, 0.08, 0xffb6d9);
        cylinder(cx, 0.16, chz, 0.06, 0.08, 0.32, 0xf7c6c7);
        box(cx, 0.58, chz + Math.sign(chz - cz) * 0.24, 0.56, 0.52, 0.08, 0xd8b4f8);
      }
      // Corner floral cafe canopy posts
      cylinder(cx + Math.sign(cx) * 2.2, 2.1, cz, 0.1, 0.13, 4.2, 0xf7c6c7);
      sphere(cx + Math.sign(cx) * 2.2, 4.25, cz, 0.28, 0xff80ab);
    }
  }
  // Overhead Open-Sky String Fairy Light Canopy & Floral Arches framing the Cafe & Cake
  for (const cz of [-151.5, -157.0, -162.5]) {
    for (let sx = -8.5; sx <= 8.5; sx += 1.7) {
      const sag = Math.cos((sx / 8.5) * (Math.PI / 2)) * 0.55;
      const fb = sphere(sx, 4.65 - sag, cz, 0.13, sx % 2 === 0 ? 0xffd6e7 : 0xffe0b5);
      fb.userData.dynamic = true;
      fairyBulbs.push(fb);
    }
  }
  for (const fx of [-9.2, 9.2]) {
    box(fx, 0.3, -157, 2.2, 0.55, 16, 0x4b2066, true);
    for (let fz = -164; fz <= -150; fz += 2.0) {
      sphere(fx, 0.72, fz, 0.28, fz % 4 === 0 ? 0xff4081 : 0xffb6d9);
    }
  }

  const grandCake = createGrandAnniversaryCake();
  grandCake.group.position.set(0, 0.05, -182);
  grandCake.group.visible = false;
  root.add(grandCake.group);

  const skySlideshow = createSkyPhotoSlideshow(
    root,
    ANNIVERSARY_MEDIA?.slideshowPhotos || [],
    { x: 0, y: 10.6, z: -172 },
    { photoMeta: ANNIVERSARY_MEDIA?.slideshowPhotoMeta || [] },
  );

  // Stage 8 — Final Couple Dance Floor Reveal (zCenter = -186)
  const stage8Floor = createStage8DanceStage(root, -186);

  // Floating Heart Balloons along Entrance, Cafe & Halls (dense clusters on sides!)
  const balloons = [
    createHeartBalloon(builder, -3.5, 3.1, 27.5, 0xff80ab, 1.9),
    createHeartBalloon(builder, -4.1, 3.5, 27.2, 0xd8b4f8, 2.2),
    createHeartBalloon(builder, 3.5, 3.1, 27.5, 0xd8b4f8, 1.9),
    createHeartBalloon(builder, 4.1, 3.5, 27.2, 0xffb6d9, 2.2),
    createHeartBalloon(builder, -6.5, 3.2, 20.5, 0xff80ab, 2.0),
    createHeartBalloon(builder, 6.5, 3.2, 20.5, 0xd8b4f8, 2.0),
    createHeartBalloon(builder, -8.5, 3.4, -151.5, 0xff4081, 2.2),
    createHeartBalloon(builder, 8.5, 3.4, -151.5, 0xffb6d9, 2.2),
    createHeartBalloon(builder, -8.5, 3.6, -162.5, 0xd8b4f8, 2.4),
    createHeartBalloon(builder, 8.5, 3.6, -162.5, 0xff4081, 2.4),
    ...[...halls, stage7Hall].flatMap((h) => [
      createHeartBalloon(builder, -6.2, 3.4, h.curtainZ - 1.5, h.cfg.djColor, 2.0),
      createHeartBalloon(builder, 6.2, 3.4, h.curtainZ - 1.5, 0xffb6d9, 2.0),
      createHeartBalloon(builder, -10.8, 3.7, h.hallCenterZ - 3.5, h.cfg.djColor, 2.3),
      createHeartBalloon(builder, -11.4, 4.1, h.hallCenterZ - 3.1, 0xff80ab, 2.5),
      createHeartBalloon(builder, 10.8, 3.7, h.hallCenterZ + 3.5, 0xffb6d9, 2.3),
      createHeartBalloon(builder, 11.4, 4.1, h.hallCenterZ + 3.1, h.cfg.djColor, 2.5),
    ]),
  ];

  // Context-Only "Enter Stage X Curtain" Targets (Stages 1..7)
  [...halls, stage7Hall].forEach((h) => {
    builder.targets.push({
      id: `enter-stage-${h.stage}`,
      type: "stage-curtain",
      stage: h.stage,
      name: `Enter Stage ${h.stage} Curtain`,
      x: 0,
      z: h.curtainZ + 1.4,
      reach: 3.1,
    });
  });

  // --------------------------------------------------------------------------
  // Ambient Sky & Particle Systems (Controlled per Active Stage)
  // --------------------------------------------------------------------------
  // 1. Crystalline Snowfall (White for Stage 1; reusable for Stage 7 #ffb6d9)
  const snowfall = createCrystallineSnowfall(root, {
    color: 0xffffff,
    count: 240,
    area: { x: 52, y: 24, z: 54 },
    center: { x: 0, y: 12, z: 4 },
    size: 0.48,
    speed: 1.1,
  });
  builder.snowfall = snowfall;
  if (typeof window !== "undefined") {
    window.__celebrationSnowfall = snowfall;
  }

  // Stage 7 & 8 Baby-Pink Crystalline Snowfall (covers z = -134..-210)
  const pinkSnowfall = createCrystallineSnowfall(root, {
    color: 0xffb6d9,
    count: 260,
    area: { x: 64, y: 26, z: 76 },
    center: { x: 0, y: 12, z: -172 },
    size: 0.52,
    speed: 1.05,
  });
  pinkSnowfall.setVisible(false);
  if (typeof window !== "undefined") {
    window.__celebrationPinkSnowfall = pinkSnowfall;
  }

  // 2. Stage 1 Open Dreamy Sky Clouds, White Doves & Falling White Flowers
  const stage1Clouds = createDreamyClouds(root, { zCenter: 0, count: 10 });
  const stage1Doves = createWhiteDoves(root, { zCenter: 0, count: 8 });
  const stage1Flowers = createFallingWhiteFlowers(root, {
    center: { x: 0, y: 12, z: 0 },
    area: { x: 26, y: 20, z: 26 },
    count: 110,
  });
  // Visible immediately at entrance/Stage 1
  stage1Clouds.setVisible(true);
  stage1Doves.setVisible(true);
  stage1Flowers.setVisible(true);

  // 3. Stage 4 Rich Continuous Romantic Red Heart Rain
  const stage4HeartRain = createFallingHearts(root, {
    center: { x: 0, y: 12, z: halls[3].hallCenterZ },
    area: { x: 34, y: 24, z: 30 },
    count: 320,
    mode: "rain",
  });
  stage4HeartRain.setVisible(false);

  // 4. Stage 5 Plentiful Red Heart Snow Shower
  const stage5HeartSnow = createFallingHearts(root, {
    center: { x: 0, y: 12, z: halls[4].hallCenterZ },
    area: { x: 34, y: 24, z: 30 },
    count: 320,
    mode: "snow",
  });
  stage5HeartSnow.setVisible(false);

  // 5. Stage 7 Open-Sky Romantic Cafe Continuous Love Hearts Shower
  const stage7HeartShower = createFallingHearts(root, {
    center: { x: 0, y: 12, z: -158 },
    area: { x: 46, y: 24, z: 46 },
    count: 260,
    mode: "snow",
  });
  stage7HeartShower.setVisible(false);

  // --------------------------------------------------------------------------
  // Sequential Stage Audio, Curtain Reveal & Finale / Dance Engine (Stages 1-8)
  // --------------------------------------------------------------------------
  const allHalls = [...halls, stage7Hall];
  let currentStage = 0; // 0 = not yet entered Stage 1; 1..7 = active stage; 8 = dance stage
  let revealedStage = 1; // Stage 1 curtain is revealed from the start
  let activeEffects = [];
  let crackerLoopTimer = null;
  let stage7FinaleTimer = null;
  let stageAudio = typeof Audio !== "undefined" ? new Audio() : null;
  let audioFadeInterval = null;
  let playerPosRef = null;

  // Stage 7 & 8 state
  let soulmatesUnlocked = false;
  let cakeGliding = false;
  let cakeGlideElapsed = 0;
  let cakeArrived = false;
  let cakeCutStarted = false;
  let cakeCutsceneActive = false;
  let cakeCutsceneElapsed = 0;
  let cakeCutDone = false;
  let cakeAudioActive = false;
  let silverKnife = null;
  let selectedDanceSongIdx = 0;
  let danceSongPlaying = false;

  if (stageAudio) {
    stageAudio.preload = "auto";
    stageAudio.loop = false;
  }

  function getCoupleAvatars() {
    const isGirl = window.playerRole === "girl";
    const local = window.localAvatar;
    const partner = window.getOrCreateCouplePartner?.();
    return {
      boy: isGirl ? partner : local,
      girl: isGirl ? local : partner,
    };
  }

  function ensureBothSoulmatesSashes() {
    const { boy, girl } = getCoupleAvatars();
    if (boy) equipSoulmatesSash(boy);
    if (girl) equipSoulmatesSash(girl);
  }

  const danceChoreographer = createDanceChoreographer({
    zCenter: -186,
    getCoupleAvatars,
    onBurst() {
      const { boy } = getCoupleAvatars();
      const bx = boy?.group?.position?.x || 0;
      const bz = boy?.group?.position?.z || -186;
      window.spawnCoupleHeartParticles?.(bx, 1.8, bz, "heart");
      launchSashRibbonBlast(
        root,
        {
          leftOrigin: { x: -6.5, y: 1.5, z: -184 },
          rightOrigin: { x: 6.5, y: 1.5, z: -184 },
          colors: [0xff69b4, 0xd8b4f8, 0x93c5fd, 0xffd700],
          sparkle: true,
        },
        activeEffects,
      );
    },
    onStepFinish() {
      const { boy, girl } = getCoupleAvatars();
      if (boy) boy.group.position.y = 0;
      if (girl) girl.group.position.y = 0;
      if (typeof window !== "undefined") {
        window.__celebrationCutsceneLock = false;
        window.__celebrationCameraOverride = null;
      }
      updateDancePanelUI();
    },
  });

  let ytPlayer = null;
  let ytApiLoading = false;
  function stopDanceYtPlayer() {
    try {
      ytPlayer?.stopVideo?.();
    } catch {}
  }

  function startDanceYtFallback(youtubeId, expectedIdx) {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    if (!youtubeId || navigator.onLine === false) return;

    const ensureHost = () => {
      let el = document.getElementById("dance-yt-player");
      if (!el) {
        el = document.createElement("div");
        el.id = "dance-yt-player";
        el.style.cssText = "position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;";
        document.body.appendChild(el);
      }
      return el;
    };

    const bootPlayer = () => {
      if (!window.YT?.Player || !danceSongPlaying || selectedDanceSongIdx !== expectedIdx) return;
      ensureHost();
      try {
        if (!ytPlayer) {
          ytPlayer = new window.YT.Player("dance-yt-player", {
            height: "1",
            width: "1",
            videoId: youtubeId,
            playerVars: { autoplay: 1, loop: 1, playlist: youtubeId, controls: 0 },
            events: {
              onReady: (ev) => {
                if (danceSongPlaying && selectedDanceSongIdx === expectedIdx) {
                  ev.target.setVolume?.(78);
                  ev.target.playVideo?.();
                }
              },
              onStateChange: (ev) => {
                if (ev.data === window.YT?.PlayerState?.PLAYING && danceSongPlaying) {
                  // Pause HTML5 synth fallback cleanly once genuine YouTube audio starts
                  if (stageAudio && !stageAudio.paused && stageAudio.src?.startsWith("blob:")) {
                    try { stageAudio.pause(); } catch {}
                  }
                } else if (ev.data === window.YT?.PlayerState?.ENDED && danceSongPlaying) {
                  ev.target.seekTo?.(0);
                  ev.target.playVideo?.();
                }
              },
              onError: () => {
                stopDanceYtPlayer();
              },
            },
          });
        } else if (typeof ytPlayer.loadVideoById === "function") {
          ytPlayer.loadVideoById({ videoId: youtubeId });
        }
      } catch {}
    };

    if (window.YT?.Player) {
      bootPlayer();
    } else if (!ytApiLoading) {
      ytApiLoading = true;
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        bootPlayer();
      };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = () => { ytApiLoading = false; };
      document.head.appendChild(tag);
    }
  }

  function stopStageAudio() {
    if (audioFadeInterval) {
      clearInterval(audioFadeInterval);
      audioFadeInterval = null;
    }
    stopDanceYtPlayer();
    if (stageAudio) {
      stageAudio.onended = null;
      try {
        stageAudio.pause();
        stageAudio.currentTime = 0;
      } catch {}
    }
    danceSongPlaying = false;
    cakeAudioActive = false;
  }

  function stopCrackerLoop() {
    if (crackerLoopTimer) {
      clearInterval(crackerLoopTimer);
      crackerLoopTimer = null;
    }
  }

  function clearStage7Timer() {
    if (stage7FinaleTimer) {
      clearTimeout(stage7FinaleTimer);
      stage7FinaleTimer = null;
    }
  }

  function playTrackUrl(url, { loop = false, onEnded = null } = {}) {
    stopStageAudio();
    if (!stageAudio || !url) return;
    stageAudio.src = url;
    stageAudio.loop = loop;
    stageAudio.volume = 0.02;
    stageAudio.onended = onEnded || null;

    stageAudio.play().catch(() => {
      const resumeOnce = () => {
        stageAudio.play().catch(() => {});
        window.removeEventListener("pointerdown", resumeOnce);
      };
      window.addEventListener("pointerdown", resumeOnce, { once: true });
    });

    audioFadeInterval = setInterval(() => {
      if (!stageAudio || stageAudio.paused) {
        clearInterval(audioFadeInterval);
        audioFadeInterval = null;
        return;
      }
      if (stageAudio.volume < 0.75) {
        stageAudio.volume = Math.min(0.75, stageAudio.volume + 0.08);
      } else {
        clearInterval(audioFadeInterval);
        audioFadeInterval = null;
      }
    }, 60);
  }

  async function playStageAudio(stageNum) {
    stopStageAudio();
    if (!stageAudio) return;
    const basePath = CUSTOM_STAGE_AUDIO_BASES?.[stageNum - 1];
    const fallbackUrl = ANNIVERSARY_MEDIA?.stageSongs?.[stageNum - 1];
    const url = basePath
      ? await resolveStageAudioUrl(basePath, fallbackUrl)
      : fallbackUrl;
    if (!url || currentStage !== stageNum) return;

    stageAudio.src = url;
    stageAudio.loop = false;
    stageAudio.volume = 0.02;

    stageAudio.onended = () => {
      if (currentStage === stageNum && stageNum >= 1 && stageNum <= 6) {
        const nextStage = stageNum + 1;
        // Reveal/open next curtain once when song ends for the first time
        if (revealedStage < nextStage) {
          revealStageCurtain(nextStage, false);
        }
        // Loop Stage N song cleanly from 0:00 while staying in Stage N
        try {
          stageAudio.currentTime = 0;
          stageAudio.play().catch(() => {});
        } catch {}
      }
    };

    const tryPlay = () => {
      stageAudio.play().catch(() => {
        // Retry once on next pointer interaction if autoplay blocked
        const resumeOnce = () => {
          if (currentStage === stageNum) {
            stageAudio.play().catch(() => {});
          }
          window.removeEventListener("pointerdown", resumeOnce);
        };
        window.addEventListener("pointerdown", resumeOnce, { once: true });
      });
    };
    tryPlay();

    // Smooth fade-in
    audioFadeInterval = setInterval(() => {
      if (!stageAudio || currentStage !== stageNum) {
        clearInterval(audioFadeInterval);
        audioFadeInterval = null;
        return;
      }
      if (stageAudio.volume < 0.72) {
        stageAudio.volume = Math.min(0.72, stageAudio.volume + 0.07);
      } else {
        clearInterval(audioFadeInterval);
        audioFadeInterval = null;
      }
    }, 65);
  }

  function revealStageCurtain(stageNum, isRemote = false) {
    if (stageNum < 1 || stageNum > 7) return;
    revealedStage = Math.max(revealedStage, stageNum);
    const hall = allHalls[stageNum - 1];
    if (hall && !hall.revealed) {
      hall.revealed = true;
      hall.blocker.w = 0; // Unlock forward passage
      hall.revealProgress = 0;
      hall.pathwayGroup.visible = true;
      if (!hall.entered) {
        hall.curtainGroup.visible = true;
        hall.curtainGroup.scale.y = 1.0;
      }
    }
    updateHostToggleUI();

    if (!isRemote && typeof window.broadcastRPC === "function") {
      window.broadcastRPC({
        type: "STAGE_CURTAIN_REVEAL",
        stage: stageNum,
        timestamp: Date.now(),
      });
    }
  }

  function updateAtmosphereForStage(stageNum) {
    const isS1 = stageNum <= 1;
    snowfall.setVisible(isS1);
    if (isS1) snowfall.setColor(0xffffff);
    pinkSnowfall.setVisible(stageNum >= 7);
    stage7HeartShower.setVisible(stageNum >= 7);
    stage1Clouds.setVisible(isS1 || stageNum === 2 || stageNum === 3);
    stage1Doves.setVisible(isS1);
    stage1Flowers.setVisible(isS1);
    stage4HeartRain.setVisible(stageNum === 4);
    stage5HeartSnow.setVisible(stageNum === 5);
  }

  // ---------- Stage 7 Button DOM ("🎂 Cut the Cake") ----------
  function ensureCutCakeButtonDOM() {
    if (typeof document === "undefined") return null;
    let btn = document.getElementById("btn-cut-cake");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "btn-cut-cake";
      btn.type = "button";
      btn.textContent = "🎂 Cut the Cake";
      btn.style.cssText = [
        "position:fixed",
        "bottom:146px",
        "left:50%",
        "transform:translateX(-50%)",
        "z-index:125",
        "display:none",
        "padding:13px 28px",
        "border-radius:999px",
        "border:2px solid #ffd6e7",
        "background:linear-gradient(135deg,#ff4081,#c084fc)",
        "color:#fff",
        "font-size:1.05rem",
        "font-weight:800",
        "cursor:pointer",
        "box-shadow:0 8px 28px rgba(255,64,129,0.55)",
        "letter-spacing:0.4px",
      ].join(";");
      document.body.appendChild(btn);

      btn.onclick = (e) => {
        e.stopPropagation();
        startCakeCuttingCutscene(false);
      };
      ["pointerdown", "mousedown", "touchstart"].forEach((evt) => {
        btn.addEventListener(evt, (e) => e.stopPropagation(), { passive: true });
      });
    }
    return btn;
  }

  function syncCutCakeButtonVisibility() {
    const btn = document.getElementById("btn-cut-cake");
    if (!btn) return;
    const show =
      root.visible &&
      currentStage === 7 &&
      cakeArrived &&
      !cakeCutStarted &&
      !cakeCutDone &&
      !stage8Floor.isRevealed();
    btn.style.display = show ? "inline-flex" : "none";
  }

  // ---------- Stage 8 Context-Only Couple Dance Panel ----------
  function selectDanceSong(idx, isRemote = false) {
    const songs = ANNIVERSARY_MEDIA?.partyDanceSongs || [];
    if (!songs.length) return;
    selectedDanceSongIdx = ((idx % songs.length) + songs.length) % songs.length;
    const targetIdx = selectedDanceSongIdx;
    const track = songs[targetIdx];

    // 1. Start synth immediately (zero dead air) + clear prior YT/audio
    playTrackUrl(track.url, { loop: true });
    danceSongPlaying = true;
    updateDancePanelUI();

    // 2. Prefer downloaded local assets/music/dance/*.mp3/.m4a via zero-404 server resolver
    if (track.localBase && typeof fetch === "function") {
      fetch(`/api/resolve-audio?base=${encodeURIComponent(track.localBase)}`)
        .then((r) => (r.ok && (r.headers.get("content-type") || "").includes("json") ? r.json() : null))
        .then((data) => {
          if (!danceSongPlaying || selectedDanceSongIdx !== targetIdx) return;
          if (data?.url) {
            playTrackUrl(window.location.origin + data.url, { loop: true });
            danceSongPlaying = true;
          } else if (track.youtubeId && !navigator.webdriver) {
            startDanceYtFallback(track.youtubeId, targetIdx);
          }
        })
        .catch(() => {
          if (track.youtubeId && !navigator.webdriver && danceSongPlaying && selectedDanceSongIdx === targetIdx) {
            startDanceYtFallback(track.youtubeId, targetIdx);
          }
        });
    } else if (track.youtubeId && !navigator.webdriver) {
      startDanceYtFallback(track.youtubeId, targetIdx);
    }

    if (!isRemote && typeof window.broadcastRPC === "function") {
      window.broadcastRPC({
        type: "DANCE_SONG_SELECT",
        index: selectedDanceSongIdx,
        timestamp: Date.now(),
      });
    }
  }

  function startDanceStep(stepId, isRemote = false) {
    revealStage8(true);
    if (cakeCutsceneActive) return;
    // Strict loop-until-stop: require clicking Stop before starting a different step
    if (danceChoreographer.isActive()) return;
    const step = danceChoreographer.startStep(stepId);
    window.setCelebrationPOV?.(false);
    if (typeof window !== "undefined") {
      window.__celebrationCutsceneLock = true;
    }
    // Start a dance floor song automatically if nothing is playing on Stage 8 yet
    if (!danceSongPlaying && ANNIVERSARY_MEDIA?.partyDanceSongs?.length) {
      selectDanceSong(selectedDanceSongIdx, isRemote);
    }
    updateDancePanelUI();

    if (!isRemote && typeof window.broadcastRPC === "function") {
      window.broadcastRPC({
        type: "DANCE_STEP_START",
        stepId: step.id,
        timestamp: Date.now(),
      });
    }
  }

  function ensureDancePanelDOM() {
    if (typeof document === "undefined") return null;
    let panel = document.getElementById("dance-stage-panel");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "dance-stage-panel";
      panel.style.cssText = [
        "position:fixed",
        "bottom:112px",
        "right:16px",
        "width:340px",
        "max-width:calc(100vw - 32px)",
        "z-index:120",
        "display:none",
        "flex-direction:column",
        "gap:8px",
        "padding:12px 14px",
        "border-radius:18px",
        "background:rgba(32,12,48,0.92)",
        "backdrop-filter:blur(12px)",
        "border:1.5px solid #ffb6d9",
        "box-shadow:0 10px 32px rgba(0,0,0,0.5)",
        "color:#fff0f7",
        "font-family:system-ui,-apple-system,sans-serif",
        "font-size:0.8rem",
      ].join(";");

      const songs = ANNIVERSARY_MEDIA?.partyDanceSongs || [];
      const songButtonsHtml = songs
        .map(
          (s, i) =>
            `<button type="button" class="dance-song-btn" data-song-idx="${i}" style="text-align:left;padding:5px 8px;border-radius:10px;border:1px solid rgba(255,182,217,0.35);background:rgba(255,255,255,0.08);color:#ffe4f2;font-size:0.74rem;cursor:pointer;font-weight:600;">🎵 ${s.title}</button>`,
        )
        .join("");

      const stepsHtml = DANCE_STEPS.map(
        (st) =>
          `<button type="button" class="dance-step-btn" data-step-id="${st.id}" style="text-align:left;padding:5px 7px;border-radius:10px;border:1px solid rgba(216,180,248,0.4);background:rgba(192,132,252,0.16);color:#fff;font-size:0.72rem;cursor:pointer;font-weight:600;">${st.icon} ${st.name.replace(/^\d+\.\s*/, "")}</button>`,
      ).join("");

      panel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,182,217,0.28);padding-bottom:6px;">
          <span style="font-weight:800;font-size:0.86rem;color:#ffb6d9;">💃 Romantic & Western Dance Floor</span>
          <span id="dance-active-badge" style="font-size:0.7rem;color:#93c5fd;font-weight:700;">On Dance Floor</span>
        </div>
        <div id="dance-active-step-bar" style="display:none;align-items:center;justify-content:space-between;gap:8px;background:rgba(255,64,129,0.22);border:1px solid #ff80ab;border-radius:12px;padding:6px 10px;">
          <span id="dance-active-step-label" style="font-weight:700;font-size:0.76rem;color:#ffe4f2;">Dancing...</span>
          <button id="btn-stop-dance-step" type="button" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:3px 9px;font-size:0.72rem;font-weight:700;cursor:pointer;">⏹ Stop</button>
        </div>
        <div id="dance-panel-controls" style="display:flex;flex-direction:column;gap:8px;">
          <div>
            <div style="font-weight:700;font-size:0.74rem;color:#f3d6ff;margin-bottom:4px;">🎵 Dance Floor Song (<span id="dance-current-song-title">${songs[0]?.title || "Dance Mix"}</span>)</div>
            <div style="display:grid;grid-template-columns:1fr;gap:4px;max-height:112px;overflow-y:auto;">${songButtonsHtml}</div>
          </div>
          <div>
            <div style="font-weight:700;font-size:0.74rem;color:#ffb6d9;margin-bottom:4px;">✨ 10 Couple Dance Cutscenes (Loops Until ⏹ Stop)</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;max-height:145px;overflow-y:auto;">${stepsHtml}</div>
          </div>
        </div>
      `;
      document.body.appendChild(panel);

      panel.querySelectorAll(".dance-song-btn").forEach((b) => {
        b.onclick = (e) => {
          e.stopPropagation();
          const idx = Number(b.dataset.songIdx || 0);
          selectDanceSong(idx, false);
        };
      });
      panel.querySelectorAll(".dance-step-btn").forEach((b) => {
        b.onclick = (e) => {
          e.stopPropagation();
          startDanceStep(b.dataset.stepId, false);
        };
      });
      const stopBtn = panel.querySelector("#btn-stop-dance-step");
      if (stopBtn) {
        stopBtn.onclick = (e) => {
          e.stopPropagation();
          danceChoreographer.stop();
          const { boy, girl } = getCoupleAvatars();
          if (boy) boy.group.position.y = 0;
          if (girl) girl.group.position.y = 0;
          if (typeof window !== "undefined") {
            window.__celebrationCutsceneLock = false;
            window.__celebrationCameraOverride = null;
          }
          updateDancePanelUI();
        };
      }
      ["pointerdown", "mousedown", "touchstart"].forEach((evt) => {
        panel.addEventListener(evt, (e) => e.stopPropagation(), { passive: true });
      });
    }
    return panel;
  }

  function updateDancePanelUI() {
    const panel = ensureDancePanelDOM();
    if (!panel) return;
    const onFloor =
      root.visible &&
      stage8Floor.isRevealed() &&
      stage8Floor.isOnDanceStage(playerPosRef) &&
      !cakeCutsceneActive;
    panel.style.display = onFloor ? "flex" : "none";
    if (!onFloor) return;

    const songs = ANNIVERSARY_MEDIA?.partyDanceSongs || [];
    const curTitle = document.getElementById("dance-current-song-title");
    if (curTitle && songs[selectedDanceSongIdx]) {
      curTitle.textContent = songs[selectedDanceSongIdx].title;
    }
    panel.querySelectorAll(".dance-song-btn").forEach((b) => {
      const idx = Number(b.dataset.songIdx);
      const active = idx === selectedDanceSongIdx && danceSongPlaying;
      b.style.background = active
        ? "linear-gradient(135deg,#ff4081,#9333ea)"
        : "rgba(255,255,255,0.08)";
      b.style.borderColor = active ? "#ffd700" : "rgba(255,182,217,0.35)";
    });

    const activeStep = danceChoreographer.getActiveStep();
    const stepBar = document.getElementById("dance-active-step-bar");
    const stepLabel = document.getElementById("dance-active-step-label");
    const controls = document.getElementById("dance-panel-controls");
    if (stepBar && stepLabel && controls) {
      if (activeStep) {
        stepBar.style.display = "flex";
        stepLabel.textContent = `${activeStep.icon} ${activeStep.name}`;
        controls.style.display = "none";
      } else {
        stepBar.style.display = "none";
        controls.style.display = "flex";
      }
    }
  }

  function unlockCakeAndSashesImmediately() {
    stopCrackerLoop();
    soulmatesUnlocked = true;
    ensureBothSoulmatesSashes();
    grandCake.group.visible = true;
    grandCake.group.position.set(0, 0.05, -159.5);
    cakeGliding = false;
    cakeArrived = true;
    skySlideshow.start();
    syncCutCakeButtonVisibility();
  }

  function revealStage8(isRemote = false) {
    if (stage8Floor.isRevealed()) return;
    stage8Floor.reveal();
    pinkSnowfall.setVisible(true);
    syncCutCakeButtonVisibility();
    updateDancePanelUI();
    updateHostToggleUI();

    if (!isRemote && typeof window.broadcastRPC === "function") {
      window.broadcastRPC({
        type: "STAGE8_REVEAL",
        timestamp: Date.now(),
      });
    }
  }

  function startCakeCuttingCutscene(isRemote = false) {
    if (cakeCutStarted || cakeCutsceneActive) return;
    cakeCutStarted = true;
    cakeCutsceneActive = true;
    cakeCutsceneElapsed = 0;

    // Immediately hide the "Cut the Cake" button
    const cutBtn = ensureCutCakeButtonDOM();
    if (cutBtn) cutBtn.style.display = "none";

    // Sync via WebRTC immediately
    if (!isRemote && typeof window.broadcastRPC === "function") {
      window.broadcastRPC({
        type: "CAKE_CUT_START",
        timestamp: Date.now(),
      });
    }

    // Ensure cake, sashes, and slideshow are in place
    unlockCakeAndSashesImmediately();
    if (cutBtn) cutBtn.style.display = "none";

    // Stage 7 Cake Audio Persistence: keep assets/music/cake cutting playing smoothly without restart if already active
    resolveStageAudioUrl(CUSTOM_CAKE_AUDIO_BASE, ANNIVERSARY_MEDIA?.cakeCuttingSong).then((cakeUrl) => {
      const targetUrl = cakeUrl || ANNIVERSARY_MEDIA?.cakeCuttingSong;
      const alreadyPlayingCake =
        cakeAudioActive &&
        stageAudio &&
        !stageAudio.paused &&
        targetUrl &&
        stageAudio.src === targetUrl;
      if (targetUrl && !alreadyPlayingCake) {
        cakeAudioActive = true;
        playTrackUrl(targetUrl, { loop: true });
        cakeAudioActive = true;
      }
    });

    // Switch to 3rd-Person Cinematic Mode & Lock WASD
    window.setCelebrationPOV?.(false);
    if (typeof window !== "undefined") {
      window.__celebrationCutsceneLock = true;
    }

    if (!silverKnife) {
      silverKnife = createSilverCakeKnife();
      silverKnife.userData.dynamic = true;
      root.add(silverKnife);
    }
    silverKnife.visible = true;
  }

  function enterStage(stageNum, isRemote = false) {
    if (stageNum < 1 || stageNum > 7) return;
    const hall = allHalls[stageNum - 1];
    if (!hall) return;

    // Unlock, then immediately CLOSE the Red Velvet Curtain BEHIND on entry!
    revealStageCurtain(stageNum, true);
    hall.entered = true;
    hall.revealProgress = 1;
    hall.curtainGroup.visible = true;
    hall.curtainGroup.scale.y = 1.0;
    hall.blocker.w = 9.0; // Physically separates previous stage behind

    if (currentStage === stageNum) return;
    currentStage = stageNum;

    // Crisp Web Audio Confetti/Sash Cannon Blast SFX
    playConfettiCannonSFX();

    if (stageNum <= 6) {
      // 1. Stop previous song & start Stage N track from 0:00
      playStageAudio(stageNum);

      // 2. Side 3D Sash/Ribbon Confetti Blasts
      launchSashRibbonBlast(
        root,
        {
          leftOrigin: { x: -9.5, y: 2.2, z: hall.curtainZ - 3.5 },
          rightOrigin: { x: 9.5, y: 2.2, z: hall.curtainZ - 3.5 },
          colors: hall.cfg.sashColors,
          sparkle: hall.cfg.sparkle,
        },
        activeEffects,
      );

      // 3. Stage-specific atmosphere
      updateAtmosphereForStage(stageNum);

      // 4. Endless Multi-Spaced Sky Cracker Show centered closer in CURRENT hall sky (Left, Center, Right)
      stopCrackerLoop();
      const burstPositions = [
        { x: 0, y: 12.2, z: hall.hallCenterZ - 3.5 },
        { x: -10.5, y: 11.4, z: hall.hallCenterZ - 1.0 },
        { x: 10.5, y: 11.4, z: hall.hallCenterZ - 1.0 },
      ];
      let burstWaveIdx = 0;
      const spawnSpacedWave = () => {
        const pos = burstPositions[burstWaveIdx % burstPositions.length];
        burstWaveIdx++;
        launchStageSkyCracker(root, hall.cfg, pos, activeEffects);
      };
      // Fire immediate wide salvo on entry, then alternate spaced bursts seamlessly
      launchStageSkyCracker(root, hall.cfg, burstPositions[0], activeEffects);
      launchStageSkyCracker(root, hall.cfg, burstPositions[1], activeEffects);
      launchStageSkyCracker(root, hall.cfg, burstPositions[2], activeEffects);
      crackerLoopTimer = setInterval(() => {
        if (currentStage === stageNum && root.visible) {
          spawnSpacedWave();
        }
      }, 2200);
    } else if (stageNum === 7) {
      // Stage 7 Grand Anniversary Finale!
      // 1. Stop Stage 6 audio & start Stage 7 Cake Audio (assets/music/cake cutting) continuously!
      stopStageAudio();
      cakeAudioActive = true;
      resolveStageAudioUrl(CUSTOM_CAKE_AUDIO_BASE, ANNIVERSARY_MEDIA?.cakeCuttingSong).then((cakeUrl) => {
        if (currentStage === 7 && !stage8Floor.isOnDanceStage(playerPosRef) && !danceSongPlaying) {
          playTrackUrl(cakeUrl || ANNIVERSARY_MEDIA?.cakeCuttingSong, { loop: true });
          cakeAudioActive = true;
        }
      });

      // 2. Blue + Baby Pink + Red sash blasts
      launchSashRibbonBlast(
        root,
        {
          leftOrigin: { x: -9.5, y: 2.2, z: hall.curtainZ - 3.5 },
          rightOrigin: { x: 9.5, y: 2.2, z: hall.curtainZ - 3.5 },
          colors: hall.cfg.sashColors,
          sparkle: true,
        },
        activeEffects,
      );

      // 3. Continuous Baby Pink Crystalline Snowfall (#ffb6d9) + Stage 7 Cafe Love Hearts Shower
      updateAtmosphereForStage(7);

      // 4. Grand Colorful Sky Cracker Show across the entire Stage 7 Cafe Sky!
      stopCrackerLoop();
      const s7Positions = [
        { x: 0, y: 13.0, z: -158 },
        { x: -11.5, y: 12.2, z: -162 },
        { x: 11.5, y: 12.2, z: -162 },
      ];
      s7Positions.forEach((p) => launchStage7FinaleCracker(root, p, activeEffects));
      let s7Wave = 0;
      crackerLoopTimer = setInterval(() => {
        if (currentStage === 7 && root.visible && !soulmatesUnlocked) {
          const p = s7Positions[s7Wave % s7Positions.length];
          s7Wave++;
          launchStage7FinaleCracker(root, p, activeEffects);
        }
      }, 1900);

      // 5. After ~7 seconds showcase: auto-stop crackers, equip Soulmates sashes, glide in Anniversary Cake -> Slideshow + Cut Button!
      clearStage7Timer();
      stage7FinaleTimer = setTimeout(() => {
        if (!root.visible || soulmatesUnlocked) return;
        stopCrackerLoop();
        soulmatesUnlocked = true;
        ensureBothSoulmatesSashes();

        // Start gliding the Grand Anniversary Cake down the illuminated aisle
        grandCake.group.visible = true;
        grandCake.group.position.set(0, 0.05, -182);
        cakeGliding = true;
        cakeGlideElapsed = 0;
      }, 7000);
    }

    updateHostToggleUI();
    syncCutCakeButtonVisibility();

    if (!isRemote && typeof window.broadcastRPC === "function") {
      window.broadcastRPC({
        type: "STAGE_ENTER",
        stage: stageNum,
        initiatorRole: window.playerRole || "boy",
        timestamp: Date.now(),
      });
    }
  }

  // Host-only "Next Stage ⏭" rapid test button inside collapsible corner toggle
  function nextStageTest() {
    if (currentStage < 7) {
      const targetStage = currentStage + 1;
      if (currentStage >= 1) {
        revealStageCurtain(targetStage, false);
      }
      const hall = allHalls[targetStage - 1];
      if (hall && typeof window.teleportInCelebration === "function") {
        window.teleportInCelebration(0, hall.curtainZ - 3.0);
      }
      enterStage(targetStage, false);
    } else if (!stage8Floor.isRevealed()) {
      unlockCakeAndSashesImmediately();
      revealStage8(false);
      if (typeof window.teleportInCelebration === "function") {
        window.teleportInCelebration(0, -184);
      }
    }
    updateHostToggleUI();
  }

  function updateHostToggleUI() {
    const label = document.getElementById("host-stage-status");
    const nextBtn = document.getElementById("btn-next-stage-test");
    if (label) {
      if (stage8Floor.isRevealed()) {
        label.textContent = "Stage 8 • Couple Dance Floor";
      } else if (currentStage === 0) {
        label.textContent = "Ready: Stage 1";
      } else {
        label.textContent = `Stage ${currentStage} / 7 • ${allHalls[currentStage - 1]?.cfg.title || ""}`;
      }
    }
    if (nextBtn) {
      const done = stage8Floor.isRevealed();
      nextBtn.disabled = done;
      nextBtn.textContent = done ? "Stage 8 Active ✓" : "Next Stage ⏭";
    }
  }

  function ensureHostStageToggleDOM() {
    if (typeof document === "undefined") return;
    ensureCutCakeButtonDOM();
    ensureDancePanelDOM();
    let wrap = document.getElementById("host-stage-debug");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "host-stage-debug";
      wrap.style.cssText =
        "position:fixed;bottom:116px;left:16px;z-index:115;display:none;flex-direction:column;align-items:flex-start;gap:6px;font-family:system-ui,-apple-system,sans-serif;";
      wrap.innerHTML = `
        <div id="host-stage-panel" style="display:none;background:rgba(32,12,44,0.92);backdrop-filter:blur(10px);border:1.5px solid #ffb6d9;border-radius:14px;padding:8px 10px;box-shadow:0 6px 20px rgba(0,0,0,0.45);color:#ffe4f0;font-size:0.78rem;gap:8px;align-items:center;">
          <span id="host-stage-status" style="font-weight:700;">Ready: Stage 1</span>
          <button id="btn-next-stage-test" type="button" style="background:linear-gradient(135deg,#ff4081,#c084fc);color:#fff;border:none;border-radius:12px;padding:5px 10px;font-weight:700;font-size:0.76rem;cursor:pointer;">Next Stage ⏭</button>
        </div>
        <button id="host-stage-toggle" type="button" title="Host Stage Controls" style="background:rgba(44,16,56,0.88);border:1.5px solid rgba(255,182,217,0.7);color:#ffb6d9;border-radius:999px;padding:5px 11px;font-size:0.75rem;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.35);">🎛️ Stages</button>
      `;
      document.body.appendChild(wrap);

      const toggleBtn = document.getElementById("host-stage-toggle");
      const panel = document.getElementById("host-stage-panel");
      const nextBtn = document.getElementById("btn-next-stage-test");

      toggleBtn.onclick = (e) => {
        e.stopPropagation();
        panel.style.display = panel.style.display === "flex" ? "none" : "flex";
      };
      nextBtn.onclick = (e) => {
        e.stopPropagation();
        nextStageTest();
      };
      ["pointerdown", "mousedown", "touchstart"].forEach((evt) => {
        wrap.addEventListener(evt, (e) => e.stopPropagation(), { passive: true });
      });
    }
    const isHost = window.playerRole !== "girl";
    wrap.style.display = isHost && root.visible ? "flex" : "none";
    updateHostToggleUI();
    syncCutCakeButtonVisibility();
    updateDancePanelUI();
  }

  function cleanup() {
    stopStageAudio();
    stopCrackerLoop();
    clearStage7Timer();
    danceChoreographer.stop();
    cakeCutsceneActive = false;
    if (typeof window !== "undefined") {
      window.__celebrationCutsceneLock = false;
      window.__celebrationCameraOverride = null;
    }
    if (silverKnife) silverKnife.visible = false;
    activeEffects.forEach((fx) => fx.dispose?.());
    activeEffects = [];
    const wrap = document.getElementById("host-stage-debug");
    if (wrap) wrap.style.display = "none";
    const cutBtn = document.getElementById("btn-cut-cake");
    if (cutBtn) cutBtn.style.display = "none";
    const dancePanel = document.getElementById("dance-stage-panel");
    if (dancePanel) dancePanel.style.display = "none";
  }

  const stageEngine = {
    getState: () => ({
      currentStage,
      revealedStage,
      soulmatesUnlocked,
      cakeArrived,
      cakeCutStarted,
      cakeCutDone,
      stage8Revealed: stage8Floor.isRevealed(),
      activeDanceStep: danceChoreographer.getActiveStep()?.id || null,
      selectedDanceSongIdx,
      slideshowIndex: skySlideshow.getCurrentIndex(),
      slideshowMode: skySlideshow.getTransitionMode(),
      slideshowTransitionsSeen: skySlideshow.getUsedTransitions(),
    }),
    isStageTargetReady: (stageNum) => {
      const h = allHalls[stageNum - 1];
      return !!h && h.revealed && !h.entered && stageNum > currentStage;
    },
    enterStage,
    revealStageCurtain,
    nextStageTest,
    startCakeCuttingCutscene,
    revealStage8,
    selectDanceSong,
    startDanceStep,
    nextSlideshowPhoto: () => skySlideshow.nextSlide(),
    getAudioElement: () => stageAudio,
    getHalls: () =>
      allHalls.map((h) => ({
        stage: h.stage,
        curtainZ: h.curtainZ,
        hallCenterZ: h.hallCenterZ,
        revealed: h.revealed,
        entered: h.entered,
      })),
    cleanup,
    ensureHostStageToggleDOM,
  };

  builder.stageEngine = stageEngine;
  if (typeof window !== "undefined") {
    window.__anniversaryStageEngine = stageEngine;
  }

  const origSetPlayer = builder.setPlayer;
  builder.setPlayer = (p) => {
    origSetPlayer(p);
    playerPosRef = p;
  };

  const baseUpdate = builder.update;
  let lastT = null;
  builder.update = (state, elapsed) => {
    baseUpdate(state, elapsed);
    const dt = lastT === null ? 0.016 : Math.min(0.05, Math.max(0, elapsed - lastT));
    lastT = elapsed;

    // Update ambient particle systems & Finale / Dance props
    snowfall.update(dt, elapsed);
    pinkSnowfall.update(dt, elapsed);
    stage1Clouds.update(dt, elapsed);
    stage1Doves.update(dt, elapsed);
    stage1Flowers.update(dt, elapsed);
    stage4HeartRain.update(dt, elapsed);
    stage5HeartSnow.update(dt, elapsed);
    stage7HeartShower.update(dt, elapsed);
    grandCake.update(elapsed);
    skySlideshow.update(dt, elapsed);
    stage8Floor.update(dt, elapsed);

    if (soulmatesUnlocked) {
      ensureBothSoulmatesSashes();
    }

    // Smoothly glide Stage 7 Cake down the illuminated aisle (-182 -> -159.5)
    if (cakeGliding) {
      cakeGlideElapsed += dt;
      const p = Math.min(1, cakeGlideElapsed / 2.6);
      const ease = 1 - Math.pow(1 - p, 3);
      grandCake.group.position.set(0, 0.05, -182 + 22.5 * ease);
      if (p >= 1) {
        grandCake.group.position.set(0, 0.05, -159.5);
        cakeGliding = false;
        cakeArrived = true;
        skySlideshow.start();
        syncCutCakeButtonVisibility();
      }
    }

    // 12-Second 3rd-Person Cinematic Cake-Cutting Cutscene
    if (cakeCutsceneActive) {
      cakeCutsceneElapsed += dt;
      const p = Math.min(1, cakeCutsceneElapsed / 12.0);
      const { boy, girl } = getCoupleAvatars();
      if (boy && girl) {
        [boy, girl].forEach((av) => {
          av.pose.rotation.set(0, 0, 0);
          av.arms?.[0]?.rotation.set(0, 0, 0);
          av.arms?.[1]?.rotation.set(0, 0, 0);
          av.legs?.[0]?.rotation.set(0, 0, 0);
          av.legs?.[1]?.rotation.set(0, 0, 0);
        });

        if (cakeCutsceneElapsed < 2.5) {
          // Approach cake together
          const ap = cakeCutsceneElapsed / 2.5;
          const zWalk = -155.2 - ap * 2.6; // -> -157.8
          boy.group.position.set(-0.72, 0.05, zWalk);
          girl.group.position.set(0.72, 0.05, zWalk);
          boy.group.rotation.y = Math.PI;
          girl.group.rotation.y = Math.PI;
          const w = Math.sin(cakeCutsceneElapsed * 9) * 0.4;
          boy.legs?.[0]?.rotation.set(w, 0, 0);
          boy.legs?.[1]?.rotation.set(-w, 0, 0);
          girl.legs?.[0]?.rotation.set(-w, 0, 0);
          girl.legs?.[1]?.rotation.set(w, 0, 0);
          if (silverKnife) {
            silverKnife.position.set(0, 2.2, -158.3);
            silverKnife.rotation.set(-0.3, Math.PI, 0);
          }
        } else if (cakeCutsceneElapsed < 6.5) {
          // Hold silver cake knife together & slice gently into the cake
          const sp = (cakeCutsceneElapsed - 2.5) / 4.0;
          const slice = Math.sin(sp * Math.PI * 2) * 0.18 + 0.18;
          boy.group.position.set(-0.62, 0.05, -157.85);
          girl.group.position.set(0.62, 0.05, -157.85);
          boy.group.rotation.y = Math.PI - 0.35;
          girl.group.rotation.y = Math.PI + 0.35;
          boy.pose.rotation.x = 0.14;
          girl.pose.rotation.x = 0.14;
          boy.arms?.[1]?.rotation.set(1.05, -0.35, -0.2);
          girl.arms?.[0]?.rotation.set(1.05, 0.35, 0.2);
          if (silverKnife) {
            silverKnife.position.set(0, 3.12 - slice * 0.45, -159.35);
            silverKnife.rotation.set(-0.35 - slice * 0.25, Math.PI, 0);
          }
          if (Math.random() < dt * 3.5) {
            window.spawnCoupleHeartParticles?.(0, 3.1, -159.4, "sparkle");
          }
        } else if (cakeCutsceneElapsed < 10.0) {
          // Turn toward each other & gently feed a bite
          const fp = (cakeCutsceneElapsed - 6.5) / 3.5;
          if (silverKnife) silverKnife.visible = false;
          boy.group.position.set(-0.48, 0.05, -157.85);
          girl.group.position.set(0.48, 0.05, -157.85);
          boy.group.rotation.y = Math.PI / 2;
          girl.group.rotation.y = -Math.PI / 2;
          const feedWave = Math.sin(fp * Math.PI * 2);
          boy.pose.rotation.x = 0.1;
          girl.pose.rotation.x = 0.1;
          boy.arms?.[1]?.rotation.set(1.25 + feedWave * 0.25, 0.2, -0.15);
          girl.arms?.[0]?.rotation.set(1.25 - feedWave * 0.25, -0.2, 0.15);
          if (Math.random() < dt * 4.5) {
            window.spawnCoupleHeartParticles?.(0, 1.85, -157.85, "heart");
          }
        } else {
          // Celebrate amidst floating hearts & baby-pink snow
          boy.group.position.set(-0.62, 0.05 + Math.abs(Math.sin(p * 18)) * 0.14, -157.85);
          girl.group.position.set(0.62, 0.05 + Math.abs(Math.sin(p * 18)) * 0.14, -157.85);
          boy.group.rotation.y = 0.2;
          girl.group.rotation.y = -0.2;
          boy.arms?.forEach((a, i) => a.rotation.set(2.35, 0, i === 0 ? -0.35 : 0.35));
          girl.arms?.forEach((a, i) => a.rotation.set(2.35, 0, i === 0 ? -0.35 : 0.35));
          if (Math.random() < dt * 6) {
            window.spawnCoupleHeartParticles?.(0, 2.0, -157.85, "heart");
          }
        }

        // Smooth orbiting 3rd-person cinematic camera framing couple, cake & slideshow
        const camAng = cakeCutsceneElapsed * 0.22;
        window.__celebrationCameraOverride = {
          pos: [Math.sin(camAng) * 5.8, 3.2, -154.0 + Math.cos(camAng) * 2.2],
          lookAt: [0, 2.2, -160.2],
        };
      }

      if (cakeCutsceneElapsed >= 12.0) {
        cakeCutsceneActive = false;
        cakeCutDone = true;
        if (silverKnife) silverKnife.visible = false;
        if (boy && girl) {
          [boy, girl].forEach((av) => {
            av.pose.rotation.set(0, 0, 0);
            av.arms?.forEach((a) => a.rotation.set(0, 0, 0));
            av.legs?.forEach((l) => l.rotation.set(0, 0, 0));
            av.group.position.y = 0;
          });
        }
        if (typeof window !== "undefined") {
          window.__celebrationCutsceneLock = false;
          window.__celebrationCameraOverride = null;
        }
        revealStage8(false);
      }
    } else if (danceChoreographer.isActive()) {
      danceChoreographer.update(dt);
    }

    // Update sky crackers & sash blasts
    activeEffects = activeEffects.filter((fx) => fx.update(dt));

    // Animate Royal Red Velvet curtain OPENING ahead when revealed (and closed behind once entered)
    for (const h of allHalls) {
      if (h.entered) {
        // Stay closed behind couple
        h.curtainGroup.visible = true;
        h.curtainGroup.scale.y = 1.0;
      } else if (h.revealed) {
        if (h.revealProgress < 1) {
          h.revealProgress = Math.min(1, h.revealProgress + dt * 1.4);
          h.curtainGroup.scale.y = Math.max(0.01, 1 - h.revealProgress);
          h.curtainGroup.visible = h.revealProgress < 0.98;
        } else {
          h.curtainGroup.visible = false;
        }
      } else {
        // Strictly closed & opaque while awaiting song completion
        h.curtainGroup.visible = true;
        h.curtainGroup.scale.y = 1.0;
      }
      const isPlayingHere = currentStage === h.stage;
      h.djBooth.eqBars.forEach((bar, bIdx) => {
        if (isPlayingHere) {
          const level =
            0.35 + Math.abs(Math.sin(elapsed * (6 + bIdx * 1.3) + bIdx)) * 1.15;
          bar.scale.y = level;
          bar.position.y = 0.52 + level * 0.5;
        } else {
          bar.scale.y = 0.25;
          bar.position.y = 0.62;
        }
      });
    }

    // Stop Stage 7 Cake Audio ONLY when couple steps onto the Stage 8 Dance Floor
    if (
      root.visible &&
      stage8Floor.isRevealed() &&
      stage8Floor.isOnDanceStage(playerPosRef) &&
      !cakeCutsceneActive &&
      !danceSongPlaying &&
      cakeAudioActive
    ) {
      stopStageAudio();
      currentStage = 8;
    }

    // Automatic pass-through detection when walking straight through a revealed curtain
    if (playerPosRef && root.visible && !cakeCutsceneActive && !danceChoreographer.isActive()) {
      for (const h of allHalls) {
        if (
          h.revealed &&
          !h.entered &&
          h.stage > currentStage &&
          Math.abs(playerPosRef.x) < 4.5 &&
          playerPosRef.z <= h.curtainZ + 0.35 &&
          playerPosRef.z >= h.curtainZ - 6.0
        ) {
          enterStage(h.stage, false);
        }
      }
    }

    for (const b of balloons) {
      b.position.y =
        b.userData.baseY + Math.sin(elapsed * 1.4 + b.userData.phase) * 0.22;
      b.rotation.y = Math.sin(elapsed * 0.7 + b.userData.phase) * 0.18;
    }

    fairyBulbs.forEach((bulb, idx) => {
      const s = 0.88 + Math.sin(elapsed * 2.6 + idx * 0.7) * 0.16;
      bulb.scale.setScalar(s);
    });

    // Context-only visibility sync for HUD widgets
    const hostWrap = document.getElementById("host-stage-debug");
    if (hostWrap) {
      const shouldShow = window.playerRole !== "girl" && root.visible;
      hostWrap.style.display = shouldShow ? "flex" : "none";
    }
    syncCutCakeButtonVisibility();
    updateDancePanelUI();
  };

  batchStatic(builder);
  return builder;
}
