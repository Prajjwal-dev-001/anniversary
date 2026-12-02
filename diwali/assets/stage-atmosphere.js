import {
  G as Group,
  a as Mesh,
  I as InstancedMesh,
  n as PlaneGeometry,
  t as SphereGeometry,
  M as MeshBasicMaterial,
  d as MeshStandardMaterial,
  D as DoubleSide,
  f as CanvasTexture,
  g as SRGBColorSpace,
  A as AdditiveBlending,
} from "./world-opFD36TP.js";

// ----------------------------------------------------------------------------
// 1. Pretty Drifting Clouds (Stage 1 Open Dreamy Sky)
// ----------------------------------------------------------------------------
export function createDreamyClouds(scene, { zCenter = 0, count = 10 } = {}) {
  const group = new Group();
  group.userData.dynamic = true;
  scene.add(group);

  const cloudGeom = new SphereGeometry(1, 10, 8);
  const cloudMat = new MeshStandardMaterial({
    color: 0xfff5fb,
    emissive: 0xd8b4f8,
    emissiveIntensity: 0.25,
    roughness: 0.95,
    transparent: true,
    opacity: 0.82,
  });

  const clouds = [];
  for (let i = 0; i < count; i++) {
    const cg = new Group();
    const puffs = [
      { x: 0, y: 0, z: 0, sx: 2.8, sy: 1.3, sz: 1.8 },
      { x: -1.9, y: -0.25, z: 0.3, sx: 2.0, sy: 1.0, sz: 1.4 },
      { x: 1.95, y: -0.2, z: -0.2, sx: 2.1, sy: 1.05, sz: 1.4 },
      { x: 0.4, y: 0.65, z: 0.2, sx: 1.7, sy: 1.0, sz: 1.3 },
    ];
    for (const p of puffs) {
      const m = new Mesh(cloudGeom, cloudMat);
      m.position.set(p.x, p.y, p.z);
      m.scale.set(p.sx, p.sy, p.sz);
      cg.add(m);
    }
    const x = -34 + (i / count) * 68 + (Math.random() - 0.5) * 8;
    const y = 26 + (i % 3) * 3.2;
    const z = zCenter - 28 + (i % 4) * 14;
    cg.position.set(x, y, z);
    group.add(cg);
    clouds.push({
      group: cg,
      speed: 0.75 + (i % 4) * 0.28,
      baseY: y,
      phase: i * 0.9,
    });
  }

  return {
    group,
    setVisible(v) {
      group.visible = !!v;
    },
    update(dt, elapsed) {
      if (!group.visible) return;
      for (const c of clouds) {
        c.group.position.x += c.speed * dt;
        c.group.position.y = c.baseY + Math.sin(elapsed * 0.5 + c.phase) * 0.35;
        if (c.group.position.x > 40) c.group.position.x = -40;
      }
    },
    dispose() {
      scene.remove(group);
      cloudGeom.dispose();
      cloudMat.dispose();
    },
  };
}

// ----------------------------------------------------------------------------
// 2. Animated White Dove Birds Flying Gently Across the Sky (Stage 1)
// ----------------------------------------------------------------------------
export function createWhiteDoves(scene, { zCenter = 0, count = 8 } = {}) {
  const group = new Group();
  group.userData.dynamic = true;
  scene.add(group);

  const bodyGeom = new SphereGeometry(0.16, 8, 6);
  const wingGeom = new PlaneGeometry(0.58, 0.24);
  const doveMat = new MeshBasicMaterial({
    color: 0xffffff,
    side: DoubleSide,
    toneMapped: false,
  });

  const doves = [];
  for (let i = 0; i < count; i++) {
    const dg = new Group();

    const body = new Mesh(bodyGeom, doveMat);
    body.scale.set(0.7, 0.65, 1.8);
    dg.add(body);

    const leftWingPivot = new Group();
    const leftWing = new Mesh(wingGeom, doveMat);
    leftWing.position.set(-0.29, 0, 0);
    leftWing.rotation.x = Math.PI / 2;
    leftWingPivot.add(leftWing);
    dg.add(leftWingPivot);

    const rightWingPivot = new Group();
    const rightWing = new Mesh(wingGeom, doveMat);
    rightWing.position.set(0.29, 0, 0);
    rightWing.rotation.x = Math.PI / 2;
    rightWingPivot.add(rightWing);
    dg.add(rightWingPivot);

    dg.scale.setScalar(1.25);
    group.add(dg);
    doves.push({
      group: dg,
      leftWing: leftWingPivot,
      rightWing: rightWingPivot,
      radiusX: 11 + (i % 3) * 5.5,
      radiusZ: 9 + (i % 2) * 5,
      baseY: 16 + (i % 4) * 2.6,
      speed: 0.28 + (i % 3) * 0.08,
      phase: (i / count) * Math.PI * 2,
      centerZ: zCenter - 6,
    });
  }

  return {
    group,
    setVisible(v) {
      group.visible = !!v;
    },
    update(_dt, elapsed) {
      if (!group.visible) return;
      for (const d of doves) {
        const ang = elapsed * d.speed + d.phase;
        const x = Math.cos(ang) * d.radiusX;
        const z = d.centerZ + Math.sin(ang * 0.85) * d.radiusZ;
        const y = d.baseY + Math.sin(elapsed * 1.4 + d.phase) * 0.9;

        const nextAng = ang + 0.05;
        const nx = Math.cos(nextAng) * d.radiusX;
        const nz = d.centerZ + Math.sin(nextAng * 0.85) * d.radiusZ;

        d.group.position.set(x, y, z);
        d.group.rotation.y = Math.atan2(nx - x, nz - z);

        const flap = Math.sin(elapsed * 8.5 + d.phase * 2) * 0.58;
        d.leftWing.rotation.z = flap;
        d.rightWing.rotation.z = -flap;
      }
    },
    dispose() {
      scene.remove(group);
      bodyGeom.dispose();
      wingGeom.dispose();
      doveMat.dispose();
    },
  };
}

// ----------------------------------------------------------------------------
// 3. Falling White Flowers (Stage 1)
// ----------------------------------------------------------------------------
let cachedFlowerTex = null;
function getWhiteFlowerTexture() {
  if (cachedFlowerTex) return cachedFlowerTex;
  const cvs = document.createElement("canvas");
  cvs.width = 128;
  cvs.height = 128;
  const ctx = cvs.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);
  ctx.translate(64, 64);

  ctx.shadowColor = "rgba(255,255,255,0.85)";
  ctx.shadowBlur = 10;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    ctx.beginPath();
    ctx.ellipse(0, -24, 15, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#fde68a";
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();

  cachedFlowerTex = new CanvasTexture(cvs);
  cachedFlowerTex.colorSpace = SRGBColorSpace;
  return cachedFlowerTex;
}

export function createFallingWhiteFlowers(
  scene,
  { center = { x: 0, y: 12, z: 0 }, area = { x: 26, y: 20, z: 26 }, count = 110 } = {},
) {
  const geom = new PlaneGeometry(0.45, 0.45);
  const mat = new MeshBasicMaterial({
    map: getWhiteFlowerTexture(),
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    side: DoubleSide,
    toneMapped: false,
  });

  const mesh = new InstancedMesh(geom, mat, count);
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  mesh.userData.dynamic = true;
  scene.add(mesh);

  const particles = Array.from({ length: count }, () => ({
    x: center.x + (Math.random() - 0.5) * area.x,
    y: center.y + (Math.random() - 0.5) * area.y,
    z: center.z + (Math.random() - 0.5) * area.z,
    vy: 1.1 + Math.random() * 1.1,
    phase: Math.random() * Math.PI * 2,
    rx: Math.random() * Math.PI,
    ry: Math.random() * Math.PI,
    rz: Math.random() * Math.PI,
    scale: 0.7 + Math.random() * 0.6,
  }));

  const dummy = new Group();
  const minY = Math.max(0.25, center.y - area.y * 0.5);
  const maxY = center.y + area.y * 0.5;

  return {
    mesh,
    setVisible(v) {
      mesh.visible = !!v;
    },
    update(dt, elapsed) {
      if (!mesh.visible) return;
      const step = Math.min(0.05, Math.max(0, dt));
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        p.y -= p.vy * step;
        p.rx += step * 1.2;
        p.ry += step * 1.4;
        p.rz += step * 0.8;
        if (p.y < minY) {
          p.y = maxY;
          p.x = center.x + (Math.random() - 0.5) * area.x;
          p.z = center.z + (Math.random() - 0.5) * area.z;
        }
        dummy.position.set(
          p.x + Math.sin(elapsed * 0.9 + p.phase) * 0.6,
          p.y,
          p.z + Math.cos(elapsed * 0.8 + p.phase) * 0.5,
        );
        dummy.rotation.set(p.rx, p.ry, p.rz);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
    dispose() {
      scene.remove(mesh);
      geom.dispose();
      mat.dispose();
    },
  };
}

// ----------------------------------------------------------------------------
// 4. Falling Red Hearts (Stage 4 Heart Rain & Stage 5 Heart Snow)
// ----------------------------------------------------------------------------
let cachedRedHeartTex = null;
function getRedHeartTexture() {
  if (cachedRedHeartTex) return cachedRedHeartTex;
  const cvs = document.createElement("canvas");
  cvs.width = 128;
  cvs.height = 128;
  const ctx = cvs.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);
  ctx.translate(64, 68);

  ctx.shadowColor = "#ff1744";
  ctx.shadowBlur = 18;
  const grad = ctx.createRadialGradient(0, -10, 4, 0, -5, 48);
  grad.addColorStop(0, "#ff80ab");
  grad.addColorStop(0.55, "#ff1744");
  grad.addColorStop(1, "#c51162");
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(0, 32);
  ctx.bezierCurveTo(-52, -4, -46, -50, 0, -22);
  ctx.bezierCurveTo(46, -50, 52, -4, 0, 32);
  ctx.fill();

  cachedRedHeartTex = new CanvasTexture(cvs);
  cachedRedHeartTex.colorSpace = SRGBColorSpace;
  return cachedRedHeartTex;
}

export function createFallingHearts(
  scene,
  {
    center = { x: 0, y: 12, z: -78 },
    area = { x: 26, y: 22, z: 26 },
    count = 180,
    mode = "rain", // "rain" (Stage 4 faster) | "snow" (Stage 5 soft drift)
  } = {},
) {
  const geom = new PlaneGeometry(0.55, 0.55);
  const mat = new MeshBasicMaterial({
    map: getRedHeartTexture(),
    transparent: true,
    opacity: 0.94,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending,
    toneMapped: false,
  });

  const mesh = new InstancedMesh(geom, mat, count);
  mesh.frustumCulled = false;
  mesh.renderOrder = 7;
  mesh.userData.dynamic = true;
  scene.add(mesh);

  const isRain = mode === "rain";
  const particles = Array.from({ length: count }, () => ({
    x: center.x + (Math.random() - 0.5) * area.x,
    y: center.y + (Math.random() - 0.5) * area.y,
    z: center.z + (Math.random() - 0.5) * area.z,
    vy: isRain ? 3.2 + Math.random() * 2.4 : 1.0 + Math.random() * 0.9,
    phase: Math.random() * Math.PI * 2,
    ry: Math.random() * Math.PI * 2,
    vry: isRain ? 0.6 : 1.3,
    scale: isRain ? 0.65 + Math.random() * 0.65 : 0.72 + Math.random() * 0.72,
  }));

  const dummy = new Group();
  const minY = Math.max(0.2, center.y - area.y * 0.5);
  const maxY = center.y + area.y * 0.5;

  return {
    mesh,
    setVisible(v) {
      mesh.visible = !!v;
    },
    update(dt, elapsed) {
      if (!mesh.visible) return;
      const step = Math.min(0.05, Math.max(0, dt));
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        p.y -= p.vy * step;
        p.ry += p.vry * step;
        if (p.y < minY) {
          p.y = maxY;
          p.x = center.x + (Math.random() - 0.5) * area.x;
          p.z = center.z + (Math.random() - 0.5) * area.z;
        }
        const sway = isRain ? 0.22 : 0.85;
        dummy.position.set(
          p.x + Math.sin(elapsed * 1.1 + p.phase) * sway,
          p.y,
          p.z + Math.cos(elapsed * 0.9 + p.phase) * sway * 0.7,
        );
        dummy.rotation.set(0, p.ry, Math.sin(elapsed * 1.6 + p.phase) * 0.15);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
    dispose() {
      scene.remove(mesh);
      geom.dispose();
      mat.dispose();
    },
  };
}
