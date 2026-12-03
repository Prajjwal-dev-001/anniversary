import {
  G as Group,
  a as Mesh,
  B as BoxGeometry,
  C as CylinderGeometry,
  t as SphereGeometry,
  n as PlaneGeometry,
  M as MeshBasicMaterial,
  d as MeshStandardMaterial,
  D as DoubleSide,
  f as CanvasTexture,
  g as SRGBColorSpace,
  U as PointLight,
  y as createBuilder,
} from "./world-opFD36TP.js";

export const DANCE_STEPS = [
  { id: "waltz", name: "1. Slow Romantic Waltz", duration: 9, icon: "💃" },
  { id: "bachata", name: "2. Sensual Bachata Sway", duration: 8, icon: "🌹" },
  { id: "ballroom_dip", name: "3. Ballroom Spin & Low Dip", duration: 10, icon: "🌀" },
  { id: "forehead_slow", name: "4. Forehead-to-Forehead Slow Dance", duration: 8, icon: "🥰" },
  { id: "moonlight_tango", name: "5. Moonlight Tango Glide", duration: 9, icon: "🌙" },
  { id: "back_hug_sway", name: "6. Back-Hug Romantic Sway", duration: 8, icon: "🫂" },
  { id: "twirl_embrace", name: "7. Under-Arm Twirl & Embrace", duration: 9, icon: "✨" },
  { id: "starlight_lift", name: "8. Starlight Lift & Spin", duration: 10, icon: "🌟" },
  { id: "cheek_sway", name: "9. Cheek-to-Cheek Acoustic Sway", duration: 8, icon: "🎶" },
  { id: "finale_dip", name: "10. Grand Finale Dip & Heart Shower", duration: 10, icon: "💖" },
];

function createDanceBanner(title, subtitle, width = 9.5, height = 2.2) {
  const cvs = document.createElement("canvas");
  cvs.width = 1024;
  cvs.height = 256;
  const ctx = cvs.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 1024, 256);
  grad.addColorStop(0, "rgba(56, 16, 72, 0.95)");
  grad.addColorStop(0.5, "rgba(110, 26, 98, 0.95)");
  grad.addColorStop(1, "rgba(42, 16, 68, 0.95)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 256);

  ctx.strokeStyle = "#ffb6d9";
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 1008, 240);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "#ff4081";
  ctx.shadowBlur = 22;
  ctx.fillStyle = "#fff0f7";
  ctx.font = "bold 50px 'Segoe UI', Arial, sans-serif";
  ctx.fillText(title, 512, 98, 940);

  ctx.shadowColor = "#93c5fd";
  ctx.shadowBlur = 12;
  ctx.fillStyle = "#e0f2fe";
  ctx.font = "600 28px 'Segoe UI', Arial, sans-serif";
  ctx.fillText(subtitle, 512, 178, 920);

  const tex = new CanvasTexture(cvs);
  tex.colorSpace = SRGBColorSpace;
  return new Mesh(
    new PlaneGeometry(width, height),
    new MeshBasicMaterial({ map: tex, side: DoubleSide, toneMapped: false }),
  );
}

export function createStage8DanceStage(root, zCenter = -186) {
  const stageGroup = new Group();
  stageGroup.userData.dynamic = true;
  stageGroup.visible = false;
  root.add(stageGroup);

  const b = createBuilder(stageGroup);

  // Glowing Approach Pathway from Stage 7 (z = -164 -> -177)
  b.box(0, 0.05, -170.5, 4.4, 0.04, 13.5, 0xffb6d9);
  for (let z = -165; z >= -176; z -= 1.8) {
    b.light(-2.1, 0.2, z, 0xff80ab);
    b.light(2.1, 0.2, z, 0x93c5fd);
  }

  // Raised Illuminated Couple Dance Floor (16.5m x 16.5m)
  b.box(0, 0.14, zCenter, 17.5, 0.28, 17.5, 0x3b1754);
  b.box(0, 0.3, zCenter, 16.2, 0.06, 16.2, 0xd8b4f8);
  b.box(0, 0.34, zCenter, 14.0, 0.05, 14.0, 0x26123d);

  // 16 Pulsing Pastel Disco Tiles on the Dance Floor
  const discoTiles = [];
  const tileColors = [0xffb6d9, 0xd8b4f8, 0x93c5fd, 0xff80ab];
  for (let gx = 0; gx < 4; gx++) {
    for (let gz = 0; gz < 4; gz++) {
      const mat = new MeshBasicMaterial({
        color: tileColors[(gx + gz) % tileColors.length],
        transparent: true,
        opacity: 0.45,
        toneMapped: false,
      });
      const tile = new Mesh(new BoxGeometry(3.1, 0.04, 3.1), mat);
      tile.position.set(-4.95 + gx * 3.3, 0.37, zCenter - 4.95 + gz * 3.3);
      stageGroup.add(tile);
      discoTiles.push({ tile, mat, idx: gx * 4 + gz });
    }
  }

  // Overhead Truss Archway + Spinning Disco Prism Ball + Fairy Bulbs
  for (const px of [-8.0, 8.0]) {
    for (const pz of [zCenter + 7.5, zCenter - 7.5]) {
      b.cylinder(px, 3.2, pz, 0.16, 0.2, 6.4, 0xf7c6c7);
      b.sphere(px, 6.5, pz, 0.32, 0xff80ab);
    }
    b.box(px, 6.4, zCenter, 0.26, 0.26, 15.4, 0xd8b4f8);
  }
  b.box(0, 6.4, zCenter, 16.4, 0.28, 0.28, 0xffb6d9);

  // Spinning Disco Ball
  const discoBall = new Mesh(
    new SphereGeometry(0.85, 16, 12),
    new MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.9, roughness: 0.15 }),
  );
  discoBall.position.set(0, 5.5, zCenter);
  stageGroup.add(discoBall);

  // Soft Spotlights
  const spotPink = new PointLight(0xff80ab, 2.8, 28, 1.2);
  spotPink.position.set(-4, 6.0, zCenter);
  const spotBlue = new PointLight(0x93c5fd, 2.6, 28, 1.2);
  spotBlue.position.set(4, 6.0, zCenter);
  stageGroup.add(spotPink, spotBlue);

  // Backstage Party Music Console & Banner (No "DJ" text)
  const djZ = zCenter - 9.2;
  b.box(0, 0.95, djZ, 5.6, 1.5, 1.5, 0x2c123f);
  b.box(0, 1.75, djZ, 5.8, 0.14, 1.65, 0xf7c6c7);
  const eqBars = [];
  for (let i = 0; i < 8; i++) {
    const bar = b.box(-1.75 + i * 0.5, 1.0, djZ + 0.78, 0.3, 0.85, 0.08, tileColors[i % 4]);
    eqBars.push(bar);
  }
  const banner = createDanceBanner(
    "💃 STAGE 8 • COUPLE DANCE FLOOR 🕺",
    "Pick Your Song & Dance Together Forever 💖",
    10.4,
    2.4,
  );
  banner.position.set(0, 4.1, djZ - 0.3);
  stageGroup.add(banner);

  let revealed = false;

  return {
    group: stageGroup,
    zCenter,
    isRevealed: () => revealed,
    reveal() {
      revealed = true;
      stageGroup.visible = true;
    },
    isOnDanceStage(pos) {
      if (!revealed || !pos) return false;
      return (
        Math.abs(pos.x) <= 9.0 &&
        pos.z <= zCenter + 10.5 &&
        pos.z >= zCenter - 10.5
      );
    },
    update(dt, elapsed) {
      if (!revealed || !stageGroup.visible) return;
      discoBall.rotation.y += dt * 1.1;
      discoTiles.forEach(({ mat, idx }) => {
        mat.opacity = 0.25 + 0.38 * (0.5 + 0.5 * Math.sin(elapsed * 3.5 + idx * 0.8));
      });
      eqBars.forEach((bar, idx) => {
        const lvl = 0.35 + Math.abs(Math.sin(elapsed * (6.2 + idx * 0.9) + idx)) * 1.25;
        bar.scale.y = lvl;
        bar.position.y = 0.55 + lvl * 0.42;
      });
      spotPink.position.x = Math.sin(elapsed * 1.2) * 5.0;
      spotBlue.position.x = -Math.sin(elapsed * 1.2) * 5.0;
    },
  };
}

// ----------------------------------------------------------------------------
// 10 Western & Romantic Couple Dance Steps (Strict Loop-Until-Stop Behavior)
// ----------------------------------------------------------------------------
function resetAvatarPose(av) {
  if (!av) return;
  av.pose.position.set(0, 0, 0);
  av.pose.rotation.set(0, 0, 0);
  if (av.legs?.[0]) av.legs[0].rotation.set(0, 0, 0);
  if (av.legs?.[1]) av.legs[1].rotation.set(0, 0, 0);
  if (av.arms?.[0]) av.arms[0].rotation.set(0, 0, 0);
  if (av.arms?.[1]) av.arms[1].rotation.set(0, 0, 0);
}

export function createDanceChoreographer({
  zCenter = -186,
  getCoupleAvatars,
  onBurst,
}) {
  let activeStep = null;
  let elapsed = 0;
  let lastBurstCycle = -1;

  function startStep(stepId) {
    const step = DANCE_STEPS.find((s) => s.id === stepId) || DANCE_STEPS[0];
    activeStep = step;
    elapsed = 0;
    lastBurstCycle = -1;
    return step;
  }

  function stop() {
    if (!activeStep) return;
    const { boy, girl } = getCoupleAvatars();
    resetAvatarPose(boy);
    resetAvatarPose(girl);
    if (boy) boy.group.position.y = 0;
    if (girl) girl.group.position.y = 0;
    activeStep = null;
    elapsed = 0;
    lastBurstCycle = -1;
    if (typeof window !== "undefined") {
      window.__celebrationCameraOverride = null;
    }
  }

  function update(dt) {
    if (!activeStep) return false;
    elapsed += dt;
    const dur = activeStep.duration;
    const cycleIdx = Math.floor(elapsed / dur);
    const p = (elapsed % dur) / dur; // Loops seamlessly forever until Stop is clicked!
    const { boy, girl } = getCoupleAvatars();

    if (!boy || !girl) {
      stop();
      return false;
    }

    resetAvatarPose(boy);
    resetAvatarPose(girl);
    const baseY = 0.36;
    const id = activeStep.id;
    const beat = elapsed * 4.0;

    if (id === "waltz") {
      // 1. Slow Romantic Waltz
      const ang = elapsed * 0.6;
      const rad = 1.75;
      const cx = Math.sin(ang) * rad;
      const cz = zCenter + Math.cos(ang) * rad;
      const dir = ang + Math.PI / 2;
      const dx = Math.sin(dir) * 0.34;
      const dz = Math.cos(dir) * 0.34;

      boy.group.position.set(cx - dx, baseY + Math.abs(Math.sin(beat * 0.6)) * 0.06, cz - dz);
      girl.group.position.set(cx + dx, baseY + Math.abs(Math.sin(beat * 0.6)) * 0.06, cz + dz);
      boy.group.rotation.y = dir;
      girl.group.rotation.y = dir + Math.PI;
      boy.arms[0].rotation.set(0.75, 0.35, -0.35);
      boy.arms[1].rotation.set(0.65, -0.5, 0.45);
      girl.arms[0].rotation.set(0.75, 0.35, -0.35);
      girl.arms[1].rotation.set(0.65, -0.5, 0.45);
      boy.legs[0].rotation.x = Math.sin(beat * 0.6) * 0.25;
      boy.legs[1].rotation.x = -Math.sin(beat * 0.6) * 0.25;
      girl.legs[0].rotation.x = -Math.sin(beat * 0.6) * 0.25;
      girl.legs[1].rotation.x = Math.sin(beat * 0.6) * 0.25;
    } else if (id === "bachata") {
      // 2. Sensual Bachata Sway (rhythmic side-to-side hip & close hold)
      const slide = Math.sin(elapsed * 2.3) * 1.4;
      const hip = Math.sin(elapsed * 4.6) * 0.14;
      boy.group.position.set(slide - 0.3, baseY, zCenter);
      girl.group.position.set(slide + 0.3, baseY, zCenter);
      boy.group.rotation.y = Math.PI / 2;
      girl.group.rotation.y = -Math.PI / 2;
      boy.pose.rotation.z = hip * 0.5;
      girl.pose.rotation.z = -hip;
      boy.arms[0].rotation.set(0.85, 0.4, -0.3);
      boy.arms[1].rotation.set(0.85, -0.4, 0.3);
      girl.arms[0].rotation.set(0.95, 0.35, -0.25);
      girl.arms[1].rotation.set(0.95, -0.35, 0.25);
      boy.legs[0].rotation.z = hip * 1.3;
      girl.legs[1].rotation.z = -hip * 1.3;
    } else if (id === "ballroom_dip") {
      // 3. Ballroom Spin & Low Dip
      if (p < 0.6) {
        const sp = p / 0.6;
        const spread = Math.sin(sp * Math.PI) * 1.15 + 0.48;
        boy.group.position.set(-0.68, baseY, zCenter);
        boy.group.rotation.y = Math.PI / 2;
        boy.arms[1].rotation.set(1.15, 0, -0.4);
        girl.group.position.set(-0.68 + spread, baseY, zCenter);
        girl.group.rotation.y = sp * Math.PI * 4 - Math.PI / 2;
        girl.arms[0].rotation.set(1.1, 0, 0.45);
        girl.arms[1].rotation.set(0.35, 0, 0.6);
      } else {
        const dp = Math.sin(((p - 0.6) / 0.4) * Math.PI);
        boy.group.position.set(-0.32, baseY, zCenter);
        boy.group.rotation.y = Math.PI / 2;
        boy.pose.rotation.x = 0.22 * dp;
        boy.arms[0].rotation.set(0.9, 0.4, -0.3);
        boy.arms[1].rotation.set(0.9, -0.4, 0.3);
        girl.group.position.set(0.28, baseY - 0.14 * dp, zCenter);
        girl.group.rotation.y = -Math.PI / 2;
        girl.pose.rotation.x = -0.62 * dp;
        girl.arms[0].rotation.set(0.95, 0.2, -0.2);
      }
    } else if (id === "forehead_slow") {
      // 4. Forehead-to-Forehead Slow Dance
      const sway = Math.sin(elapsed * 1.6) * 0.12;
      boy.group.position.set(-0.26, baseY, zCenter + sway);
      girl.group.position.set(0.26, baseY, zCenter + sway);
      boy.group.rotation.y = Math.PI / 2;
      girl.group.rotation.y = -Math.PI / 2;
      boy.pose.rotation.x = 0.14;
      girl.pose.rotation.x = 0.14;
      boy.pose.rotation.z = sway * 0.6;
      girl.pose.rotation.z = -sway * 0.6;
      boy.arms[0].rotation.set(0.65, 0.45, -0.3);
      boy.arms[1].rotation.set(0.65, -0.45, 0.3);
      girl.arms[0].rotation.set(0.65, 0.45, -0.3);
      girl.arms[1].rotation.set(0.65, -0.45, 0.3);
    } else if (id === "moonlight_tango") {
      // 5. Moonlight Tango Glide
      const glideX = Math.sin(elapsed * 1.9) * 2.5;
      const tilt = Math.cos(elapsed * 1.9) * 0.22;
      boy.group.position.set(glideX - 0.32, baseY, zCenter);
      girl.group.position.set(glideX + 0.32, baseY, zCenter);
      boy.group.rotation.y = Math.PI / 2;
      girl.group.rotation.y = -Math.PI / 2;
      boy.pose.rotation.z = tilt;
      girl.pose.rotation.z = -tilt;
      boy.arms[0].rotation.set(1.25, 0.15, -0.5);
      boy.arms[1].rotation.set(0.75, -0.4, 0.3);
      girl.arms[1].rotation.set(1.25, -0.15, 0.5);
      girl.arms[0].rotation.set(0.75, 0.4, -0.3);
      boy.legs[0].rotation.x = Math.sin(elapsed * 3.8) * 0.42;
      girl.legs[1].rotation.x = -Math.sin(elapsed * 3.8) * 0.42;
    } else if (id === "back_hug_sway") {
      // 6. Back-Hug Romantic Sway
      const rock = Math.sin(elapsed * 1.8) * 0.1;
      girl.group.position.set(0, baseY, zCenter + 0.22);
      boy.group.position.set(0, baseY, zCenter - 0.18);
      girl.group.rotation.y = 0;
      boy.group.rotation.y = 0;
      girl.pose.rotation.z = rock;
      boy.pose.rotation.z = rock;
      boy.arms[0].rotation.set(0.85, 0.45, -0.45);
      boy.arms[1].rotation.set(0.85, -0.45, 0.45);
      girl.arms[0].rotation.set(0.35, 0.2, 0.2);
      girl.arms[1].rotation.set(0.35, -0.2, -0.2);
    } else if (id === "twirl_embrace") {
      // 7. Under-Arm Twirl & Embrace
      if (p < 0.52) {
        const tp = p / 0.52;
        const arc = Math.sin(tp * Math.PI);
        boy.group.position.set(-0.55, baseY, zCenter);
        boy.group.rotation.y = Math.PI / 2;
        boy.arms[1].rotation.set(2.15, 0, -0.25);
        girl.group.position.set(0.45 + arc * 0.9, baseY, zCenter);
        girl.group.rotation.y = tp * Math.PI * 2 - Math.PI / 2;
        girl.arms[0].rotation.set(2.1, 0, 0.25);
      } else {
        const ep = Math.sin(((p - 0.52) / 0.48) * Math.PI);
        boy.group.position.set(-0.28, baseY, zCenter);
        girl.group.position.set(0.28, baseY, zCenter);
        boy.group.rotation.y = Math.PI / 2;
        girl.group.rotation.y = -Math.PI / 2;
        boy.pose.rotation.z = Math.sin(elapsed * 2) * 0.08 * ep;
        girl.pose.rotation.z = Math.sin(elapsed * 2) * 0.08 * ep;
        boy.arms[0].rotation.set(0.85, 0.5, -0.35);
        boy.arms[1].rotation.set(0.85, -0.5, 0.35);
        girl.arms[0].rotation.set(0.85, 0.5, -0.35);
        girl.arms[1].rotation.set(0.85, -0.5, 0.35);
      }
    } else if (id === "starlight_lift") {
      // 8. Starlight Lift & Spin
      const spinAng = elapsed * 2.1;
      const liftArc = Math.sin(p * Math.PI);
      const liftY = liftArc * 0.85;
      boy.group.position.set(0, baseY, zCenter);
      boy.group.rotation.y = spinAng;
      boy.arms[0].rotation.set(2.1 * liftArc, 0.2, -0.25);
      boy.arms[1].rotation.set(2.1 * liftArc, -0.2, 0.25);

      const frontX = Math.sin(spinAng) * 0.52;
      const frontZ = Math.cos(spinAng) * 0.52;
      girl.group.position.set(frontX, baseY + liftY, zCenter + frontZ);
      girl.group.rotation.y = spinAng + Math.PI;
      girl.arms[0].rotation.set(0.3, 0, -1.1 * liftArc);
      girl.arms[1].rotation.set(0.3, 0, 1.1 * liftArc);
    } else if (id === "cheek_sway") {
      // 9. Cheek-to-Cheek Acoustic Sway
      const circleAng = elapsed * 0.35;
      const sw = Math.sin(elapsed * 2.2) * 0.09;
      boy.group.position.set(-0.22, baseY, zCenter);
      girl.group.position.set(0.22, baseY, zCenter);
      boy.group.rotation.y = Math.PI / 2 + sw * 0.5 + circleAng * 0.2;
      girl.group.rotation.y = -Math.PI / 2 + sw * 0.5 + circleAng * 0.2;
      boy.pose.rotation.x = 0.08;
      girl.pose.rotation.x = 0.08;
      boy.pose.rotation.z = sw;
      girl.pose.rotation.z = -sw;
      boy.arms[0].rotation.set(0.95, 0.45, -0.4);
      boy.arms[1].rotation.set(0.75, -0.4, 0.35);
      girl.arms[0].rotation.set(0.95, 0.45, -0.4);
      girl.arms[1].rotation.set(0.75, -0.4, 0.35);
    } else if (id === "finale_dip") {
      // 10. Grand Finale Dip & Heart Shower
      if (p < 0.42) {
        const sp = p / 0.42;
        boy.group.position.set(-0.45, baseY, zCenter);
        boy.group.rotation.y = sp * Math.PI * 2 + Math.PI / 2;
        girl.group.position.set(0.45, baseY, zCenter);
        girl.group.rotation.y = -sp * Math.PI * 2 - Math.PI / 2;
      } else {
        const dp = Math.sin(((p - 0.42) / 0.58) * Math.PI);
        boy.group.position.set(-0.3, baseY, zCenter);
        boy.group.rotation.y = Math.PI / 2;
        boy.pose.rotation.x = 0.25 * dp;
        boy.arms[0].rotation.set(0.9, 0.4, -0.3);
        boy.arms[1].rotation.set(0.9, -0.4, 0.3);

        girl.group.position.set(0.28, baseY - 0.16 * dp, zCenter);
        girl.group.rotation.y = -Math.PI / 2;
        girl.pose.rotation.x = -0.65 * dp;
        girl.arms[0].rotation.set(1.4, 0, -0.4);
        girl.arms[1].rotation.set(1.4, 0, 0.4);

        if (lastBurstCycle !== cycleIdx) {
          lastBurstCycle = cycleIdx;
          onBurst?.();
        }
      }
    }

    // Orbiting 3rd-person cinematic camera framing the couple
    if (typeof window !== "undefined") {
      const camAng = elapsed * 0.36;
      const camR = 5.4;
      window.__celebrationCameraOverride = {
        pos: [Math.sin(camAng) * camR, 2.75, zCenter + Math.cos(camAng) * camR],
        lookAt: [0, 1.45, zCenter],
      };
    }

    // Strict Loop-Until-Stop: keep running continuously until user clicks ⏹ Stop!
    return true;
  }

  return {
    startStep,
    stop,
    isActive: () => !!activeStep,
    getActiveStep: () => activeStep,
    update,
  };
}
