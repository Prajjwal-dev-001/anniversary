import {
  a as Mesh,
  G as Group,
  B as BoxGeometry,
  C as CylinderGeometry,
  t as SphereGeometry,
  n as PlaneGeometry,
  u as CircleGeometry,
  M as MeshBasicMaterial,
  d as MeshStandardMaterial,
  D as DoubleSide,
  f as CanvasTexture,
  g as SRGBColorSpace,
  h as SpriteMaterial,
  i as Sprite,
  P as Points,
  j as BufferGeometry,
  k as Float32BufferAttribute,
  q as PointsMaterial,
  m as Color,
  A as AdditiveBlending,
  U as PointLight,
  r as LinearFilter,
} from "./world-opFD36TP.js";
import { getSparkleDotTexture } from "./stage-fireworks.js";

// ----------------------------------------------------------------------------
// 1. 3D Diagonal Satin "Soulmates" Sash for Both Avatars
// ----------------------------------------------------------------------------
let cachedSashTex = null;
function getSoulmatesSashTexture() {
  if (cachedSashTex) return cachedSashTex;
  const cvs = document.createElement("canvas");
  cvs.width = 512;
  cvs.height = 128;
  const ctx = cvs.getContext("2d");

  // Satin gradient (soft ivory-pink to rose-gold)
  const grad = ctx.createLinearGradient(0, 0, 512, 128);
  grad.addColorStop(0, "#ffe4f0");
  grad.addColorStop(0.5, "#ffb6d9");
  grad.addColorStop(1, "#f7c6c7");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  // Satin sheen highlight stripe
  ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
  ctx.fillRect(0, 14, 512, 18);

  // Gold & hot-pink trim borders
  ctx.strokeStyle = "#ffd700";
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 504, 120);

  // Crisp glowing "Soulmates" text
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "#ff1493";
  ctx.shadowBlur = 14;
  ctx.fillStyle = "#5c0f38";
  ctx.font = "bold italic 56px 'Georgia', serif";
  ctx.fillText("✨ Soulmates ✨", 256, 66);

  cachedSashTex = new CanvasTexture(cvs);
  cachedSashTex.colorSpace = SRGBColorSpace;
  cachedSashTex.needsUpdate = true;
  return cachedSashTex;
}

export function equipSoulmatesSash(avatar) {
  if (!avatar || !avatar.pose) return null;
  const existing = avatar.pose.getObjectByName("soulmates-sash");
  if (existing) {
    existing.visible = true;
    return existing;
  }

  const sashGroup = new Group();
  sashGroup.name = "soulmates-sash";

  const sashMat = new MeshBasicMaterial({
    map: getSoulmatesSashTexture(),
    side: DoubleSide,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });
  const ribbonMat = new MeshStandardMaterial({
    color: 0xffb6d9,
    roughness: 0.35,
    metalness: 0.25,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  // Diagonal front & back sash ribbons clearly OUTSIDE torso, jacket, dupatta & skirt
  const frontStrip = new Mesh(new PlaneGeometry(0.86, 0.18), sashMat);
  frontStrip.position.set(0, 1.05, 0.305);
  frontStrip.rotation.z = -0.78;
  frontStrip.renderOrder = 4;
  sashGroup.add(frontStrip);

  const backStrip = new Mesh(new PlaneGeometry(0.86, 0.18), sashMat);
  backStrip.position.set(0, 1.05, -0.265);
  backStrip.rotation.y = Math.PI;
  backStrip.rotation.z = 0.78;
  backStrip.renderOrder = 4;
  sashGroup.add(backStrip);

  // Shoulder & hip wrap connectors cleanly framing exterior of outfit
  const shoulderCap = new Mesh(new BoxGeometry(0.15, 0.08, 0.58), ribbonMat);
  shoulderCap.position.set(0.27, 1.35, 0.02);
  sashGroup.add(shoulderCap);

  const waistKnot = new Mesh(new SphereGeometry(0.07, 8, 8), new MeshBasicMaterial({ color: 0xffd700 }));
  waistKnot.position.set(-0.27, 0.75, 0.305);
  sashGroup.add(waistKnot);

  avatar.pose.add(sashGroup);
  return sashGroup;
}

// ----------------------------------------------------------------------------
// 2. Grand Multi-Tier Anniversary Cake with Frosting Text
// ----------------------------------------------------------------------------
function createCakeFrostingTopTexture() {
  const cvs = document.createElement("canvas");
  cvs.width = 512;
  cvs.height = 512;
  const ctx = cvs.getContext("2d");

  // Smooth pastel baby-pink buttercream surface
  const rg = ctx.createRadialGradient(256, 256, 30, 256, 256, 256);
  rg.addColorStop(0, "#ffe6f2");
  rg.addColorStop(0.75, "#ffc2df");
  rg.addColorStop(1, "#f49ac1");
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, 512, 512);

  // Piped buttercream shell border around circumference
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const px = 256 + Math.cos(a) * 222;
    const py = 256 + Math.sin(a) * 222;
    ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#e9d5ff";
    ctx.beginPath();
    ctx.arc(px, py, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(219, 39, 119, 0.25)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Piped buttercream frosting text: "love u lots myh bachaaww !!"
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";

  const lines = ["love u lots", "myh bachaaww !!"];
  lines.forEach((line, idx) => {
    const y = idx === 0 ? 215 : 292;
    ctx.font = "bold italic 46px 'Georgia', serif";
    // Buttercream drop shadow / 3D piping depth
    ctx.fillStyle = "rgba(157, 23, 77, 0.4)";
    ctx.fillText(line, 259, y + 4);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 7;
    ctx.strokeText(line, 256, y);
    ctx.fillStyle = "#db2777";
    ctx.fillText(line, 256, y);
  });

  // Little piped frosting hearts
  ctx.font = "34px sans-serif";
  ctx.fillText("💖", 256, 136);
  ctx.fillText("💕", 256, 372);

  const tex = new CanvasTexture(cvs);
  tex.colorSpace = SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createGrandAnniversaryCake() {
  const cake = new Group();
  cake.userData.dynamic = true;

  const goldMat = new MeshStandardMaterial({ color: 0xf7c6c7, metalness: 0.55, roughness: 0.25 });
  const pinkMat = new MeshStandardMaterial({ color: 0xffb6d9, roughness: 0.55 });
  const lavMat = new MeshStandardMaterial({ color: 0xd8b4f8, roughness: 0.55 });
  const creamMat = new MeshStandardMaterial({ color: 0xfff5fb, roughness: 0.45 });
  const heartMat = new MeshBasicMaterial({ color: 0xff2a6d, toneMapped: false });

  // Ornate Cake Table / Pedestal
  const standBase = new Mesh(new CylinderGeometry(1.15, 1.35, 0.45, 24), goldMat);
  standBase.position.y = 0.225;
  cake.add(standBase);

  const standCol = new Mesh(new CylinderGeometry(0.35, 0.48, 0.55, 20), goldMat);
  standCol.position.y = 0.65;
  cake.add(standCol);

  const platter = new Mesh(new CylinderGeometry(1.55, 1.45, 0.14, 28), goldMat);
  platter.position.y = 0.96;
  cake.add(platter);

  // Tier 1 (Bottom - Baby Pink)
  const tier1 = new Mesh(new CylinderGeometry(1.32, 1.36, 0.72, 28), pinkMat);
  tier1.position.y = 1.38;
  cake.add(tier1);

  // Tier 2 (Middle - Lavender)
  const tier2 = new Mesh(new CylinderGeometry(0.98, 1.02, 0.62, 28), lavMat);
  tier2.position.y = 2.04;
  cake.add(tier2);

  // Tier 3 (Top - Baby Pink)
  const tier3 = new Mesh(new CylinderGeometry(0.68, 0.7, 0.52, 28), pinkMat);
  tier3.position.y = 2.6;
  cake.add(tier3);

  // Piped Pearl Beads around every tier rim
  const pearlGeom = new SphereGeometry(0.055, 8, 8);
  [
    { r: 1.35, y: 1.05, n: 24 },
    { r: 1.01, y: 1.74, n: 18 },
    { r: 0.71, y: 2.35, n: 14 },
  ].forEach(({ r, y, n }) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const pearl = new Mesh(pearlGeom, creamMat);
      pearl.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      cake.add(pearl);
    }
  });

  // Heart Accents around Tier 1 & Tier 2
  const heartGeom = new SphereGeometry(0.09, 8, 8);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const h = new Mesh(heartGeom, heartMat);
    h.position.set(Math.cos(a) * 1.35, 1.4, Math.sin(a) * 1.35);
    h.scale.set(1.1, 1.15, 0.5);
    cake.add(h);
  }

  // Piped Buttercream Frosting Top Surface ("love u lots myh bachaaww !!")
  const topDisc = new Mesh(
    new CircleGeometry(0.67, 32),
    new MeshBasicMaterial({ map: createCakeFrostingTopTexture(), toneMapped: false }),
  );
  topDisc.rotation.x = -Math.PI / 2;
  topDisc.position.y = 2.865;
  cake.add(topDisc);

  // Glowing Candles arranged neatly around top rim (leaving center frosting text clearly readable!)
  const flames = [];
  const candleGeom = new CylinderGeometry(0.028, 0.028, 0.34, 8);
  const flameGeom = new SphereGeometry(0.045, 8, 8);
  const flameMat = new MeshBasicMaterial({ color: 0xffd166, toneMapped: false });

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.25;
    const cx = Math.cos(a) * 0.54;
    const cz = Math.sin(a) * 0.54;
    const candle = new Mesh(candleGeom, i % 2 === 0 ? creamMat : lavMat);
    candle.position.set(cx, 3.03, cz);
    cake.add(candle);

    const flame = new Mesh(flameGeom, flameMat);
    flame.position.set(cx, 3.24, cz);
    flame.scale.set(0.75, 1.5, 0.75);
    cake.add(flame);
    flames.push(flame);
  }

  const cakeGlow = new PointLight(0xffb6d9, 2.2, 12, 1.4);
  cakeGlow.position.set(0, 3.6, 0);
  cake.add(cakeGlow);

  return {
    group: cake,
    update(elapsed) {
      flames.forEach((f, idx) => {
        const flicker = 1.0 + Math.sin(elapsed * 12 + idx * 1.7) * 0.18;
        f.scale.set(0.75, 1.45 * flicker, 0.75);
      });
    },
  };
}

export function createSilverCakeKnife() {
  const g = new Group();
  const blade = new Mesh(
    new BoxGeometry(0.04, 0.015, 0.52),
    new MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 }),
  );
  blade.position.set(0, 0, 0.26);
  g.add(blade);

  const handle = new Mesh(
    new CylinderGeometry(0.025, 0.028, 0.18, 10),
    new MeshStandardMaterial({ color: 0xffb6d9, roughness: 0.3 }),
  );
  handle.rotation.x = Math.PI / 2;
  handle.position.set(0, 0, -0.07);
  g.add(handle);
  return g;
}

// ----------------------------------------------------------------------------
// 3. Multi-Animation 3D Sky Photo Album Slideshow (Adaptive Aspect Ratio + Razor-Sharp Quality)
// ----------------------------------------------------------------------------
export function createSkyPhotoSlideshow(
  scene,
  photos = [],
  position = { x: 0, y: 10.5, z: -172 },
  { photoMeta = [] } = {},
) {
  const rootGroup = new Group();
  rootGroup.position.set(position.x, position.y, position.z);
  rootGroup.userData.dynamic = true;
  rootGroup.visible = false;
  scene.add(rootGroup);

  // Rose-Gold Picture Frame Container (dynamically scaled per photo aspect ratio!)
  const frameGroup = new Group();
  rootGroup.add(frameGroup);

  const frameBack = new Mesh(
    new BoxGeometry(1, 1, 0.24),
    new MeshStandardMaterial({ color: 0x3b174f, roughness: 0.45, metalness: 0.35 }),
  );
  frameBack.position.z = -0.15;
  frameGroup.add(frameBack);

  const borderMat = new MeshBasicMaterial({ color: 0xf7c6c7, toneMapped: false });
  const topBar = new Mesh(new BoxGeometry(1, 0.28, 0.34), borderMat);
  const botBar = new Mesh(new BoxGeometry(1, 0.28, 0.34), borderMat);
  const leftBar = new Mesh(new BoxGeometry(0.28, 1, 0.34), borderMat);
  const rightBar = new Mesh(new BoxGeometry(0.28, 1, 0.34), borderMat);
  frameGroup.add(topBar, botBar, leftBar, rightBar);

  // Adaptive 1x1 Unit Photo Plane (scaled dynamically to exact image naturalWidth / naturalHeight)
  const photoMat = new MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 1,
    side: DoubleSide,
    toneMapped: false,
  });
  const photoMesh = new Mesh(new PlaneGeometry(1, 1), photoMat);
  photoMesh.position.z = 0.02;
  frameGroup.add(photoMesh);

  let currentIdx = 0;

  function resizeFrameForAspect(aspect) {
    const safeAspect = Number.isFinite(aspect) && aspect > 0.2 ? aspect : 1.5;
    const maxW = 11.4;
    const maxH = 7.8;
    let w, h;
    if (safeAspect >= maxW / maxH) {
      w = maxW;
      h = maxW / safeAspect;
    } else {
      h = maxH;
      w = maxH * safeAspect;
    }
    photoMesh.scale.set(w, h, 1);
    frameBack.scale.set(w + 0.42, h + 0.42, 1);
    topBar.scale.set(w + 0.56, 1, 1);
    topBar.position.set(0, h / 2 + 0.14, 0);
    botBar.scale.set(w + 0.56, 1, 1);
    botBar.position.set(0, -h / 2 - 0.14, 0);
    leftBar.scale.set(1, h + 0.56, 1);
    leftBar.position.set(-w / 2 - 0.14, 0, 0);
    rightBar.scale.set(1, h + 0.56, 1);
    rightBar.position.set(w / 2 + 0.14, 0, 0);
  }

  resizeFrameForAspect(1.5);

  const slideEntries = photos.map((entry, idx) => {
    const url = typeof entry === "string" ? entry : entry.url;
    const rotateDeg =
      (typeof entry === "object" && entry?.rotateDeg) ||
      photoMeta[idx]?.rotateDeg ||
      0;

    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    tex.minFilter = LinearFilter;
    tex.magFilter = LinearFilter;
    tex.generateMipmaps = false;
    tex.anisotropy =
      (typeof window !== "undefined" && window.celebrationMaxAnisotropy) || 8;

    const slot = { tex, aspect: 1.5, loaded: false };
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const nw = img.naturalWidth || 960;
      const nh = img.naturalHeight || 640;
      const rad = (rotateDeg * Math.PI) / 180;
      const swap = Math.abs(rotateDeg) % 180 === 90;
      c.width = swap ? nh : nw;
      c.height = swap ? nw : nh;
      const ctx = c.getContext("2d");
      ctx.save();
      ctx.translate(c.width / 2, c.height / 2);
      if (rad) ctx.rotate(rad);
      ctx.drawImage(img, -nw / 2, -nh / 2, nw, nh);
      ctx.restore();

      tex.anisotropy =
        (typeof window !== "undefined" && window.celebrationMaxAnisotropy) || 8;
      tex.minFilter = LinearFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
      slot.aspect = c.width / c.height;
      slot.loaded = true;
      if (currentIdx === idx) {
        resizeFrameForAspect(slot.aspect);
      }
    };
    img.src = url;
    return slot;
  });

  // Transition Burst Particle Pool around the Frame (for Sparkles & Floating Hearts)
  const burstGroup = new Group();
  rootGroup.add(burstGroup);
  const burstParticles = [];
  const pGeom = new PlaneGeometry(0.42, 0.42);

  function spawnAlbumBurst(mode) {
    for (let i = 0; i < 22; i++) {
      const mat = new MeshBasicMaterial({
        color:
          mode === "hearts"
            ? i % 2 === 0
              ? 0xff2a6d
              : 0xffb6d9
            : i % 2 === 0
              ? 0xffd700
              : 0xffffff,
        transparent: true,
        opacity: 1,
        side: DoubleSide,
        blending: AdditiveBlending,
        toneMapped: false,
      });
      const m = new Mesh(pGeom, mat);
      m.position.set(
        (Math.random() - 0.5) * 11,
        (Math.random() - 0.5) * 7,
        0.35,
      );
      burstGroup.add(m);
      burstParticles.push({
        mesh: m,
        mat,
        vx: (Math.random() - 0.5) * 3.0,
        vy: 1.0 + Math.random() * 2.2,
        age: 0,
        life: 1.8,
      });
    }
  }

  let active = false;
  let slideTimer = 0;
  const SLIDE_DURATION = 4.6;
  const TRANSITION_DURATION = 1.05;
  const usedTransitions = [];

  function applySlide(idx) {
    if (!slideEntries.length) return;
    currentIdx = idx % slideEntries.length;
    const slot = slideEntries[currentIdx];
    photoMat.map = slot.tex;
    photoMat.needsUpdate = true;
    resizeFrameForAspect(slot.aspect);
    slideTimer = 0;

    const transitionType = currentIdx % 6;
    if (!usedTransitions.includes(transitionType)) {
      usedTransitions.push(transitionType);
    }
    if (transitionType === 3) spawnAlbumBurst("sparkles");
    if (transitionType === 5) spawnAlbumBurst("hearts");
  }

  return {
    group: rootGroup,
    start() {
      active = true;
      rootGroup.visible = true;
      applySlide(0);
    },
    stop() {
      active = false;
      rootGroup.visible = false;
    },
    getCurrentIndex: () => currentIdx,
    getTransitionMode: () => currentIdx % 6,
    getUsedTransitions: () => [...usedTransitions],
    nextSlide() {
      applySlide(currentIdx + 1);
    },
    update(dt, elapsed) {
      if (!active || !rootGroup.visible) return;
      slideTimer += dt;
      if (slideTimer >= SLIDE_DURATION) {
        applySlide(currentIdx + 1);
      }

      const t = Math.min(1, slideTimer / TRANSITION_DURATION);
      const ease = 1 - Math.pow(1 - t, 3);
      const mode = currentIdx % 6;

      // Reset transform baseline + gentle float
      const floatY = Math.sin(elapsed * 1.1) * 0.25;
      frameGroup.position.set(0, floatY, 0);
      frameGroup.rotation.set(0, 0, 0);
      frameGroup.scale.setScalar(1);
      photoMat.opacity = 1;

      if (mode === 0) {
        // Photo 1: Soft zoom & golden glow fade
        frameGroup.scale.setScalar(0.76 + ease * 0.24);
        photoMat.opacity = ease;
      } else if (mode === 1) {
        // Photo 2: 3D album page flip
        frameGroup.rotation.y = (1 - ease) * (-Math.PI * 0.55);
        photoMat.opacity = Math.min(1, t * 1.6);
      } else if (mode === 2) {
        // Photo 3: Polaroid float-up with tilt
        frameGroup.position.y = floatY - (1 - ease) * 3.5;
        frameGroup.rotation.z = (1 - ease) * -0.18;
        photoMat.opacity = ease;
      } else if (mode === 3) {
        // Photo 4: Slide-in with sparkle burst
        frameGroup.position.x = (1 - ease) * 10.5;
        photoMat.opacity = Math.min(1, t * 1.4);
      } else if (mode === 4) {
        // Photo 5: Gentle spin-reveal
        frameGroup.rotation.y = (1 - ease) * Math.PI * 2;
        frameGroup.scale.setScalar(0.45 + ease * 0.55);
        photoMat.opacity = ease;
      } else {
        // Photo 6+: Cross-dissolve with floating hearts
        photoMat.opacity = ease;
        frameGroup.scale.setScalar(0.92 + ease * 0.08);
      }

      // Update transition burst particles
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const bp = burstParticles[i];
        bp.age += dt;
        bp.mesh.position.x += bp.vx * dt;
        bp.mesh.position.y += bp.vy * dt;
        bp.mesh.rotation.z += dt * 3;
        bp.mat.opacity = Math.max(0, 1 - bp.age / bp.life);
        if (bp.age >= bp.life) {
          burstGroup.remove(bp.mesh);
          bp.mat.dispose();
          burstParticles.splice(i, 1);
        }
      }
    },
    dispose() {
      scene.remove(rootGroup);
      pGeom.dispose();
      slideEntries.forEach((s) => s.tex.dispose());
    },
  };
}

// ----------------------------------------------------------------------------
// 4. Stage 7 Grand Sky Cracker Show ("happy 2nd anniversary to myh better half...")
// ----------------------------------------------------------------------------
let cachedStage7TextTex = null;
function getStage7SkyTextTexture() {
  if (cachedStage7TextTex) return cachedStage7TextTex;
  const cvs = document.createElement("canvas");
  cvs.width = 1600;
  cvs.height = 440;
  const ctx = cvs.getContext("2d");
  ctx.clearRect(0, 0, cvs.width, cvs.height);

  const rg = ctx.createRadialGradient(800, 220, 40, 800, 220, 740);
  rg.addColorStop(0, "rgba(255, 105, 180, 0.36)");
  rg.addColorStop(0.55, "rgba(96, 165, 250, 0.2)");
  rg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, 1600, 440);

  // Dark high-contrast pill card behind bold glowing text
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.9)";
  ctx.shadowBlur = 28;
  ctx.fillStyle = "rgba(18, 5, 32, 0.92)";
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(110, 82, 1380, 276, 56);
  } else {
    ctx.rect(110, 82, 1380, 276);
  }
  ctx.fill();
  ctx.strokeStyle = "#ff80ab";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "#ff4081";
  ctx.shadowBlur = 20;
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 54px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("happy 2nd anniversary to myh better half", 800, 168, 1300);

  ctx.shadowColor = "#60a5fa";
  ctx.shadowBlur = 22;
  ctx.fillStyle = "#ffe4f2";
  ctx.font = "bold 62px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("one and only one Trapti ! 💖", 800, 272, 1300);

  cachedStage7TextTex = new CanvasTexture(cvs);
  cachedStage7TextTex.colorSpace = SRGBColorSpace;
  cachedStage7TextTex.minFilter = LinearFilter;
  cachedStage7TextTex.generateMipmaps = false;
  return cachedStage7TextTex;
}

export function launchStage7FinaleCracker(scene, worldPos, activeEffects) {
  const count = 200;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new Color(0xff69b4),
    new Color(0x60a5fa),
    new Color(0xff2a55),
    new Color(0xffd700),
    new Color(0xd8b4f8),
  ];

  const offsets = [];
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = 6.2 + (i % 4) * 1.1;
    offsets.push({
      x: Math.sin(phi) * Math.cos(theta) * r * 1.35,
      y: Math.cos(phi) * r * 0.72,
      z: Math.sin(phi) * Math.sin(theta) * r * 0.55,
    });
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
    size: 0.36,
    map: getSparkleDotTexture(),
    alphaTest: 0.01,
    vertexColors: true,
    transparent: true,
    opacity: 0.96,
    blending: AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const points = new Points(geom, pMat);
  points.frustumCulled = false;
  scene.add(points);

  const sMat = new SpriteMaterial({
    map: getStage7SkyTextTexture(),
    transparent: true,
    opacity: 0,
    depthTest: false,
    toneMapped: false,
  });
  const sprite = new Sprite(sMat);
  sprite.position.set(worldPos.x, worldPos.y + 0.4, worldPos.z);
  sprite.scale.set(2, 0.52, 1);
  sprite.renderOrder = 11;
  scene.add(sprite);

  let age = 0;
  const lifetime = 4.2;

  const fx = {
    update(dt) {
      age += dt;
      if (age < 0.85) {
        const p = Math.min(1, age / 0.85);
        const ease = 1 - Math.pow(1 - p, 3);
        const posAttr = geom.attributes.position;
        for (let i = 0; i < count; i++) {
          const off = offsets[i];
          posAttr.array[i * 3] = worldPos.x + off.x * ease;
          posAttr.array[i * 3 + 1] = worldPos.y + off.y * ease;
          posAttr.array[i * 3 + 2] = worldPos.z + off.z * ease;
        }
        posAttr.needsUpdate = true;
        const wScale = 3.0 + ease * 19.0;
        sprite.scale.set(wScale, wScale * 0.2625, 1);
        sMat.opacity = Math.min(1, age / 0.25);
      } else {
        const posAttr = geom.attributes.position;
        for (let i = 0; i < count; i++) {
          posAttr.array[i * 3 + 1] -= dt * 0.38;
        }
        posAttr.needsUpdate = true;
        sprite.position.y -= dt * 0.18;
        if (age > 2.8) {
          const fade = Math.max(0, 1 - (age - 2.8) / (lifetime - 2.8));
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

  activeEffects.push(fx);
  return fx;
}
