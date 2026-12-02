import {
  G as Group,
  a as Mesh,
  I as InstancedMesh,
  n as PlaneGeometry,
  M as MeshBasicMaterial,
  D as DoubleSide,
  f as CanvasTexture,
  g as SRGBColorSpace,
  m as Color,
  A as AdditiveBlending,
} from "./world-opFD36TP.js";

let cachedSnowflakeTexture = null;

/**
 * Generates a high-resolution (512x512) 6-pointed hexagonal crystalline snowflake
 * CanvasTexture featuring a glowing faceted central hexagon, branched dendritic
 * crystal arms, and translucent soft edges.
 */
export function createCrystallineSnowflakeTexture() {
  if (cachedSnowflakeTexture) return cachedSnowflakeTexture;

  const size = 512;
  const cx = size / 2;
  const cy = size / 2;
  const cvs = document.createElement("canvas");
  cvs.width = size;
  cvs.height = size;
  const ctx = cvs.getContext("2d");
  ctx.clearRect(0, 0, size, size);

  // Soft outer ambient halo for translucent edge glow
  const halo = ctx.createRadialGradient(cx, cy, 12, cx, cy, 245);
  halo.addColorStop(0, "rgba(255, 255, 255, 0.52)");
  halo.addColorStop(0.28, "rgba(255, 255, 255, 0.22)");
  halo.addColorStop(0.68, "rgba(255, 255, 255, 0.06)");
  halo.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  ctx.save();
  ctx.translate(cx, cy);

  const drawHexPath = (radius) => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = Math.cos(a) * radius;
      const py = Math.sin(a) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  // Faceted central hexagonal prism (alternating light/soft crystal wedges)
  const coreRadius = 64;
  for (let i = 0; i < 6; i++) {
    const a1 = (i * Math.PI) / 3 - Math.PI / 6;
    const a2 = ((i + 1) * Math.PI) / 3 - Math.PI / 6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a1) * coreRadius, Math.sin(a1) * coreRadius);
    ctx.lineTo(Math.cos(a2) * coreRadius, Math.sin(a2) * coreRadius);
    ctx.closePath();
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(255, 255, 255, 0.42)" : "rgba(255, 255, 255, 0.22)";
    ctx.fill();
  }

  // Concentric glowing faceted hexagon rings
  ctx.shadowColor = "rgba(255, 255, 255, 0.95)";
  ctx.shadowBlur = 14;
  [
    { r: 64, lw: 4.5, alpha: 0.9 },
    { r: 46, lw: 2.5, alpha: 0.72 },
    { r: 26, lw: 2.0, alpha: 0.88 },
  ].forEach(({ r, lw, alpha }) => {
    drawHexPath(r);
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.lineWidth = lw;
    ctx.stroke();
  });

  // Inner facet ribs from center to vertices
  ctx.lineWidth = 2.0;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * coreRadius, Math.sin(a) * coreRadius);
    ctx.stroke();
  }

  // 6 symmetrical branched dendritic crystal arms
  const armLength = 226;
  const branches = [
    { dist: 86, len: 56, width: 4.2, sub: true },
    { dist: 124, len: 66, width: 4.0, sub: true },
    { dist: 162, len: 50, width: 3.4, sub: true },
    { dist: 194, len: 30, width: 2.8, sub: false },
  ];

  const drawGlowStroke = (x1, y1, x2, y2, width, alpha) => {
    ctx.lineCap = "round";
    // Soft translucent frosted outer aura
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.28})`;
    ctx.lineWidth = width * 2.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Crisp bright crystalline inner core
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };

  for (let arm = 0; arm < 6; arm++) {
    ctx.save();
    ctx.rotate((arm * Math.PI) / 3);

    // Primary dendritic crystal spine
    drawGlowStroke(0, -14, 0, -armLength, 6.0, 0.96);

    // Diamond crystal tip at arm end
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.beginPath();
    ctx.moveTo(0, -armLength - 14);
    ctx.lineTo(8, -armLength + 2);
    ctx.lineTo(0, -armLength + 16);
    ctx.lineTo(-8, -armLength + 2);
    ctx.closePath();
    ctx.fill();

    // Symmetrical 60-degree dendritic branches & secondary crystal twigs
    for (const br of branches) {
      const ang = Math.PI / 3;
      const dx = Math.sin(ang) * br.len;
      const dy = -Math.cos(ang) * br.len;

      for (const side of [-1, 1]) {
        const ex = side * dx;
        const ey = -br.dist + dy;
        drawGlowStroke(0, -br.dist, ex, ey, br.width, 0.9);

        // Delicate crystal tip node
        ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
        ctx.beginPath();
        ctx.arc(ex, ey, br.width * 0.75, 0, Math.PI * 2);
        ctx.fill();

        if (br.sub) {
          const sx = side * dx * 0.54;
          const sy = -br.dist + dy * 0.54;
          const subLen = br.len * 0.34;
          drawGlowStroke(sx, sy, sx + side * subLen * 0.5, sy - subLen * 0.86, br.width * 0.58, 0.72);
          drawGlowStroke(sx, sy, sx + side * subLen * 0.95, sy - subLen * 0.12, br.width * 0.52, 0.65);
        }
      }
    }

    ctx.restore();
  }

  // Luminous central star jewel
  const coreGlow = ctx.createRadialGradient(0, 0, 1, 0, 0, 22);
  coreGlow.addColorStop(0, "rgba(255, 255, 255, 1)");
  coreGlow.addColorStop(0.5, "rgba(255, 255, 255, 0.75)");
  coreGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = coreGlow;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  cachedSnowflakeTexture = new CanvasTexture(cvs);
  cachedSnowflakeTexture.colorSpace = SRGBColorSpace;
  cachedSnowflakeTexture.needsUpdate = true;
  return cachedSnowflakeTexture;
}

/**
 * Reusable Three.js crystalline snowflake particle system.
 * Supports tinting (e.g. crisp icy white #ffffff for Stage 1, soft baby pink
 * #ffb6d9 for Stage 7), smooth drifting physics, and gentle 3D tumbling rotation.
 *
 * @param {object} scene - Three.js Scene or Group to attach the snowfall to.
 * @param {object} options
 * @param {string|number} [options.color=0xffffff] - Tint color (e.g. 0xffffff or "#ffb6d9")
 * @param {number} [options.count=240] - Number of snowflake crystals
 * @param {number|object} [options.area] - Span volume ({ x, y, z } or scalar)
 * @param {object} [options.center] - Center offset { x, y, z }
 * @param {number} [options.size=0.48] - Base crystal scale
 * @param {number} [options.speed=1.15] - Fall speed multiplier
 */
export function createCrystallineSnowfall(
  scene,
  {
    color = 0xffffff,
    count = 240,
    area = { x: 64, y: 26, z: 64 },
    center = { x: 0, y: 13, z: 0 },
    size = 0.48,
    speed = 1.15,
  } = {},
) {
  const spanX =
    typeof area === "number" ? area : (area?.x ?? area?.width ?? 64);
  const spanY =
    typeof area === "number" ? Math.max(22, area * 0.45) : (area?.y ?? area?.height ?? 26);
  const spanZ =
    typeof area === "number" ? area : (area?.z ?? area?.depth ?? 64);

  const cx = center?.x ?? 0;
  const cy = center?.y ?? spanY * 0.5;
  const cz = center?.z ?? 0;

  const texture = createCrystallineSnowflakeTexture();
  const geometry = new PlaneGeometry(1, 1);
  const material = new MeshBasicMaterial({
    map: texture,
    color: new Color(color),
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    side: DoubleSide,
    blending: AdditiveBlending,
    toneMapped: false,
  });

  const mesh = new InstancedMesh(geometry, material, count);
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  mesh.userData.dynamic = true;

  const particles = Array.from({ length: count }, () => ({
    x: cx + (Math.random() - 0.5) * spanX,
    y: cy + (Math.random() - 0.5) * spanY,
    z: cz + (Math.random() - 0.5) * spanZ,
    fallSpeed: (0.7 + Math.random() * 0.95) * speed,
    driftPhase: Math.random() * Math.PI * 2,
    driftFreq: 0.55 + Math.random() * 0.85,
    driftAmpX: 0.35 + Math.random() * 0.75,
    driftAmpZ: 0.25 + Math.random() * 0.65,
    rx: Math.random() * Math.PI * 2,
    ry: Math.random() * Math.PI * 2,
    rz: Math.random() * Math.PI * 2,
    vrx: (Math.random() - 0.5) * 1.15,
    vry: (Math.random() - 0.5) * 1.35,
    vrz: (Math.random() - 0.5) * 0.95,
    scale: size * (0.58 + Math.random() * 0.84),
  }));

  const dummy = new Group();
  const minY = Math.max(0.25, cy - spanY * 0.5);
  const maxY = cy + spanY * 0.5;

  function syncMatrices(elapsed = 0) {
    for (let i = 0; i < count; i++) {
      const p = particles[i];
      const swayX = Math.sin(elapsed * p.driftFreq + p.driftPhase) * p.driftAmpX;
      const swayZ = Math.cos(elapsed * p.driftFreq * 0.82 + p.driftPhase) * p.driftAmpZ;
      dummy.position.set(p.x + swayX, p.y, p.z + swayZ);
      dummy.rotation.set(p.rx, p.ry, p.rz);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  syncMatrices(0);
  if (scene && typeof scene.add === "function") {
    scene.add(mesh);
  }

  let totalTime = 0;

  return {
    mesh,
    texture,
    material,
    update(dt = 0.016, elapsed) {
      const step = Math.min(0.05, Math.max(0, dt));
      totalTime = Number.isFinite(elapsed) ? elapsed : totalTime + step;
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        p.y -= p.fallSpeed * step;
        p.rx += p.vrx * step;
        p.ry += p.vry * step;
        p.rz += p.vrz * step;

        if (p.y < minY) {
          p.y = maxY;
          p.x = cx + (Math.random() - 0.5) * spanX;
          p.z = cz + (Math.random() - 0.5) * spanZ;
        }
      }
      syncMatrices(totalTime);
    },
    setColor(newColor) {
      material.color.set(newColor);
    },
    setOpacity(alpha) {
      material.opacity = Math.max(0, Math.min(1, alpha));
    },
    setVisible(visible) {
      mesh.visible = !!visible;
    },
    dispose() {
      if (mesh.parent) mesh.parent.remove(mesh);
      geometry.dispose();
      material.dispose();
    },
  };
}

if (typeof window !== "undefined") {
  window.createCrystallineSnowfall = createCrystallineSnowfall;
  window.createCrystallineSnowflakeTexture = createCrystallineSnowflakeTexture;
}
