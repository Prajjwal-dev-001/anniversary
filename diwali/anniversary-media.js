/**
 * ============================================================================
 *  2ND MONTH ANNIVERSARY — CENTRALIZED MEDIA & ASSET MANIFEST
 * ============================================================================
 *  Swap in your own voice notes, favorite songs, and couple photos anytime!
 *
 *  HOW TO CUSTOMIZE:
 *  1. Put your MP3/WAV/M4A files in `/voices/` or `/sounds/` (or use HTTPS URLs),
 *     then replace the placeholder URL strings in `stageSongs`, `cakeCuttingSong`,
 *     and `partyDanceSongs`.
 *  2. Put your couple photos (JPG/PNG/WEBP) in `/photos/` (or `/art/`), then
 *     replace the placeholder strings in `slideshowPhotos`.
 *
 *  DEFAULT READY-TO-TEST PLACEHOLDERS:
 *  - Every audio placeholder below is a procedurally synthesized stereo WAV
 *    Blob URL generated cleanly in-browser, so `<audio>` elements play real
 *    romantic melodies immediately with zero CORS errors and fire native
 *    `ended` events cleanly.
 *  - Every photo placeholder below is a high-resolution (960x640) procedural
 *    Canvas love-card illustration (`data:image/png;base64,...`) ready for
 *    both <img> tags and Three.js `TextureLoader` / `CanvasTexture` without CORS.
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// Internal Procedural WAV Synth (produces clean CORS-free playable Blob URLs)
// ----------------------------------------------------------------------------
function createSynthWavBlobUrl({
  notes = [261.63, 329.63, 392.0, 523.25],
  tempoBpm = 96,
  durationSec = 10,
  waveform = "warm",
  bassFreq = 130.81,
} = {}) {
  try {
    const sampleRate = 22050;
    const totalSamples = Math.max(1, Math.floor(sampleRate * durationSec));
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
    const blockAlign = (numChannels * bitsPerSample) / 8;
    const dataSize = totalSamples * blockAlign;

    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    // Standard RIFF/WAVE header
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitsPerSample, true);
    writeStr(36, "data");
    view.setUint32(40, dataSize, true);

    const stepSec = 60 / tempoBpm;
    for (let i = 0; i < totalSamples; i++) {
      const t = i / sampleRate;
      const stepIndex = Math.floor(t / stepSec);
      const localT = t - stepIndex * stepSec;
      const noteFreq = notes[stepIndex % notes.length];

      // Smooth ADSR envelope per note + fade-in/fade-out on track edges
      const noteEnv =
        Math.min(1, localT / 0.04) *
        Math.exp(-localT * (waveform === "dance" ? 3.2 : 2.1));
      const trackEnv =
        Math.min(1, t / 0.25) * Math.min(1, (durationSec - t) / 0.5);

      let sample = 0;
      if (waveform === "dance") {
        // Bouncy romantic synth + soft bass pulse
        const lead =
          0.55 * Math.sin(2 * Math.PI * noteFreq * t) +
          0.25 * Math.sin(2 * Math.PI * noteFreq * 2 * t) +
          0.12 * Math.sin(2 * Math.PI * noteFreq * 1.5 * t);
        const bassBeat = Math.sin(2 * Math.PI * bassFreq * t) *
          Math.exp(-((t % stepSec) * 5.0)) * 0.35;
        sample = (lead * noteEnv + bassBeat) * 0.45;
      } else if (waveform === "celebration") {
        // Sparkling chime arpeggio
        const chime =
          0.6 * Math.sin(2 * Math.PI * noteFreq * t) +
          0.25 * Math.sin(2 * Math.PI * noteFreq * 2 * t) +
          0.15 * Math.sin(2 * Math.PI * noteFreq * 3 * t);
        const pad = 0.18 * Math.sin(2 * Math.PI * (bassFreq * 2) * t);
        sample = (chime * noteEnv + pad) * 0.45;
      } else {
        // Warm music-box / romantic pad
        const bell =
          0.65 * Math.sin(2 * Math.PI * noteFreq * t) +
          0.2 * Math.sin(2 * Math.PI * noteFreq * 2 * t);
        const warmPad = 0.22 * Math.sin(2 * Math.PI * bassFreq * t);
        sample = (bell * noteEnv + warmPad) * 0.42;
      }

      const clamped = Math.max(-1, Math.min(1, sample * trackEnv));
      view.setInt16(44 + i * 2, Math.floor(clamped * 32767), true);
    }

    const blob = new Blob([buffer], { type: "audio/wav" });
    return URL.createObjectURL(blob);
  } catch (err) {
    console.warn("WAV placeholder fallback error:", err);
    return "";
  }
}

// ----------------------------------------------------------------------------
// Internal Procedural Romantic Love-Card Illustration Generator (Canvas PNG)
// ----------------------------------------------------------------------------
function createLoveCardImageUrl({
  title,
  subtitle,
  badge,
  emoji,
  palette = ["#ffd6e7", "#e6c9ff", "#3a1642"],
  accent = "#ff6b9d",
}) {
  try {
    if (typeof document === "undefined") return "";
    const canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 640;
    const ctx = canvas.getContext("2d");

    // Soft twilight-to-pastel romantic sky gradient
    const bg = ctx.createLinearGradient(0, 0, 960, 640);
    bg.addColorStop(0, palette[2]);
    bg.addColorStop(0.55, "#4a1e54");
    bg.addColorStop(1, "#1d0d2e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 960, 640);

    // Dreamy glowing bokeh orbs
    const orbs = [
      { x: 180, y: 150, r: 170, c: palette[0], a: 0.22 },
      { x: 790, y: 490, r: 210, c: palette[1], a: 0.2 },
      { x: 480, y: 310, r: 240, c: accent, a: 0.16 },
    ];
    orbs.forEach((o) => {
      const rg = ctx.createRadialGradient(o.x, o.y, 10, o.x, o.y, o.r);
      rg.addColorStop(0, o.c);
      rg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.save();
      ctx.globalAlpha = o.a;
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Twinkling stars
    for (let i = 0; i < 42; i++) {
      const sx = ((i * 197 + 53) % 900) + 30;
      const sy = ((i * 131 + 29) % 580) + 30;
      const sr = (i % 3) + 1.2;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,230,245,0.85)" : "rgba(230,210,255,0.75)";
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rose-gold double ornamental frame
    ctx.strokeStyle = "#f7c6c7";
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, 896, 576);
    ctx.strokeStyle = "rgba(255, 182, 217, 0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 864, 544);

    // Top badge pill
    ctx.fillStyle = "rgba(255, 182, 217, 0.2)";
    ctx.strokeStyle = "#ffb6d9";
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(300, 82, 360, 44, 22);
    } else {
      ctx.rect(300, 82, 360, 44);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#ffe6f2";
    ctx.font = "bold 18px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(badge, 480, 104);

    // Central luminous heart silhouette + icon
    ctx.save();
    ctx.translate(480, 250);
    ctx.shadowColor = accent;
    ctx.shadowBlur = 32;
    ctx.fillStyle = "rgba(255, 133, 185, 0.28)";
    ctx.beginPath();
    ctx.moveTo(0, 42);
    ctx.bezierCurveTo(-90, -25, -80, -95, 0, -45);
    ctx.bezierCurveTo(80, -95, 90, -25, 0, 42);
    ctx.fill();
    ctx.restore();

    ctx.font = "76px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(emoji, 480, 250);

    // Main title
    ctx.shadowColor = "rgba(255, 107, 157, 0.7)";
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#fff5fa";
    ctx.font = "bold 46px 'Georgia', serif";
    ctx.fillText(title, 480, 385);
    ctx.shadowBlur = 0;

    // Subtitle
    ctx.fillStyle = "#f3d6ff";
    ctx.font = "24px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(subtitle, 480, 445);

    // Bottom footer
    ctx.fillStyle = "rgba(255, 214, 231, 0.8)";
    ctx.font = "600 18px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("iglu ❤️ uglu • 2nd Month Anniversary Album", 480, 540);

    return canvas.toDataURL("image/png");
  } catch (err) {
    console.warn("Love-card canvas fallback error:", err);
    return "";
  }
}

// ----------------------------------------------------------------------------
// Custom Stage Audio Tracks (assets/music/*) with .mp3/.wav/.m4a/.ogg Auto-Resolver
// ----------------------------------------------------------------------------
export const CUSTOM_STAGE_AUDIO_BASES = [
  "assets/music/how we met",   // Stage 1: how we met
  "assets/music/initial time", // Stage 2: initial time spend
  "assets/music/each other",   // Stage 3: for eachother
  "assets/music/fallen for u", // Stage 4: how i fallen for uh
  "assets/music/proposal",     // Stage 5: the day of proposal
  "assets/music/trust",        // Stage 6: the art of trusting and bond of love
];

export const CUSTOM_CAKE_AUDIO_BASE = "assets/music/cake cutting";

const AUDIO_EXT_CANDIDATES = [".m4a", ".mp3", ".wav", ".ogg"];
const resolvedAudioCache = new Map();

function toAbsoluteUrl(relPath) {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin + relPath;
  }
  return relPath;
}

export async function resolveStageAudioUrl(basePath, fallbackUrl = "") {
  if (!basePath) return fallbackUrl;
  if (resolvedAudioCache.has(basePath)) {
    return resolvedAudioCache.get(basePath);
  }
  const cleanBase = basePath.replace(/^\/+/, "");
  const defaultUrl = toAbsoluteUrl("/" + encodeURI(cleanBase + ".m4a"));

  if (typeof fetch !== "function") {
    resolvedAudioCache.set(basePath, defaultUrl);
    return defaultUrl;
  }

  // 1. Prefer server-side zero-404 resolver when running Node dev server
  try {
    const apiRes = await fetch(`/api/resolve-audio?base=${encodeURIComponent(cleanBase)}`);
    const ct = apiRes.headers.get("content-type") || "";
    if (apiRes.ok && ct.includes("application/json")) {
      const data = await apiRes.json();
      if (data?.url) {
        const abs = toAbsoluteUrl(data.url);
        resolvedAudioCache.set(basePath, abs);
        return abs;
      }
    }
  } catch {}

  // 2. Static-host fallback (.m4a, .mp3, .wav, .ogg) for Vercel / static hosting
  for (const ext of AUDIO_EXT_CANDIDATES) {
    const candidateUrl = toAbsoluteUrl("/" + encodeURI(cleanBase + ext));
    try {
      const headRes = await fetch(candidateUrl, { method: "HEAD" });
      if (headRes.ok) {
        resolvedAudioCache.set(basePath, candidateUrl);
        return candidateUrl;
      }
    } catch {}
  }

  resolvedAudioCache.set(basePath, fallbackUrl || defaultUrl);
  return fallbackUrl || defaultUrl;
}

export const stageSongs = CUSTOM_STAGE_AUDIO_BASES.map(
  (b) => toAbsoluteUrl("/" + encodeURI(b + ".m4a")),
);

// ----------------------------------------------------------------------------
// Cake Cutting Song (Plays continuously in Stage 7 Cake Area & Cutscene)
// ----------------------------------------------------------------------------
export let cakeCuttingSong = toAbsoluteUrl(
  "/" + encodeURI(CUSTOM_CAKE_AUDIO_BASE + ".m4a"),
);

// ----------------------------------------------------------------------------
// Stage 8 Western & Romantic Couple Dance Songs (6 Exact Tracks)
// Tier 1: Local assets/music/dance/<slug>.mp3/.m4a | Tier 2: YouTube Audio | Tier 3: Synth
// ----------------------------------------------------------------------------
export const partyDanceSongs = [
  {
    title: "Sooraj Dooba Hain",
    artist: "Arijit Singh & Aditi Singh Sharma",
    youtubeId: "nJZcbidTutE",
    localBase: "assets/music/dance/sooraj-dooba-hain",
    url: createSynthWavBlobUrl({
      notes: [329.63, 392.0, 493.88, 523.25, 659.25, 523.25, 493.88, 392.0],
      tempoBpm: 124,
      durationSec: 18,
      waveform: "dance",
      bassFreq: 130.81,
    }),
  },
  {
    title: "Ghungroo",
    artist: "Arijit Singh & Shilpa Rao",
    youtubeId: "qFkNATtc3mc",
    localBase: "assets/music/dance/ghungroo",
    url: createSynthWavBlobUrl({
      notes: [293.66, 392.0, 440.0, 587.33, 523.25, 440.0, 392.0, 329.63],
      tempoBpm: 122,
      durationSec: 18,
      waveform: "dance",
      bassFreq: 146.83,
    }),
  },
  {
    title: "Kangna Tera Ni",
    artist: "Dr. Zeus",
    youtubeId: "zlRiQ8-iZLk",
    localBase: "assets/music/dance/kangna-tera-ni",
    url: createSynthWavBlobUrl({
      notes: [349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 349.23],
      tempoBpm: 118,
      durationSec: 18,
      waveform: "dance",
      bassFreq: 174.61,
    }),
  },
  {
    title: "Chal Wahan Jaate Hain",
    artist: "Arijit Singh",
    youtubeId: "MVpAAJzPEds",
    localBase: "assets/music/dance/chal-wahan-jaate-hain",
    url: createSynthWavBlobUrl({
      notes: [261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 261.63],
      tempoBpm: 92,
      durationSec: 18,
      waveform: "warm",
      bassFreq: 130.81,
    }),
  },
  {
    title: "Perfect - Ed Sheeran",
    artist: "Ed Sheeran",
    youtubeId: "2Vv-BfVoq4g",
    localBase: "assets/music/dance/perfect-ed-sheeran",
    url: createSynthWavBlobUrl({
      notes: [293.66, 369.99, 440.0, 587.33, 493.88, 440.0, 369.99, 293.66],
      tempoBpm: 95,
      durationSec: 18,
      waveform: "warm",
      bassFreq: 146.83,
    }),
  },
  {
    title: "Until I Found You - Stephen Sanchez",
    artist: "Stephen Sanchez",
    youtubeId: "GxldQ9eX2wo",
    localBase: "assets/music/dance/until-i-found-you",
    url: createSynthWavBlobUrl({
      notes: [261.63, 329.63, 392.0, 493.88, 523.25, 440.0, 392.0, 329.63],
      tempoBpm: 101,
      durationSec: 18,
      waveform: "warm",
      bassFreq: 130.81,
    }),
  },
];

// ----------------------------------------------------------------------------
// Stage 7 Sky Photo Album Slideshow (Real Couple Photos from assets/photos/)
// Set `rotateDeg` (e.g. 90, -90, 180) in `slideshowPhotoMeta` if any photo is sideways
// ----------------------------------------------------------------------------
const REAL_COUPLE_PHOTOS = [
  "assets/photos/WhatsApp Image 2026-12-03 at 10.37.42 PM.jpeg",
  "assets/photos/WhatsApp Image 2026-12-03 at 10.37.42 PM (1).jpeg",
  "assets/photos/WhatsApp Image 2026-12-03 at 10.37.42 PM (2).jpeg",
  "assets/photos/WhatsApp Image 2026-12-03 at 10.37.43 PM.jpeg",
  "assets/photos/WhatsApp Image 2026-12-03 at 10.37.43 PM (1).jpeg",
  "assets/photos/WhatsApp Image 2026-12-03 at 10.37.43 PM (2).jpeg",
  "assets/photos/WhatsApp Image 2026-12-03 at 10.37.44 PM.jpeg",
];

export const slideshowPhotos = REAL_COUPLE_PHOTOS.map((p) =>
  toAbsoluteUrl("/" + encodeURI(p)),
);

export const slideshowPhotoMeta = REAL_COUPLE_PHOTOS.map(() => ({
  rotateDeg: 0, // Change to 90, -90, or 180 if any photo needs rotation
}));

export const ANNIVERSARY_MEDIA = {
  stageSongs,
  cakeCuttingSong,
  partyDanceSongs,
  slideshowPhotos,
  slideshowPhotoMeta,
  resolveStageAudioUrl,
  CUSTOM_STAGE_AUDIO_BASES,
  CUSTOM_CAKE_AUDIO_BASE,
};

if (typeof window !== "undefined") {
  window.ANNIVERSARY_MEDIA = ANNIVERSARY_MEDIA;
  // Auto-resolve custom extensions (.m4a, .mp3, .wav, .ogg) in background
  CUSTOM_STAGE_AUDIO_BASES.forEach((base, i) => {
    resolveStageAudioUrl(base, stageSongs[i]).then((url) => {
      if (url) stageSongs[i] = url;
    });
  });
  resolveStageAudioUrl(CUSTOM_CAKE_AUDIO_BASE, cakeCuttingSong).then((url) => {
    if (url) {
      cakeCuttingSong = url;
      ANNIVERSARY_MEDIA.cakeCuttingSong = url;
    }
  });
  // Auto-discover any added/renamed photos (e.g. 1.jpeg..7.jpeg or WhatsApp photos)
  if (typeof fetch === "function") {
    fetch("/api/list-photos")
      .then((r) => (r.ok && (r.headers.get("content-type") || "").includes("json") ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.photos) && data.photos.length > 0) {
          const absPhotos = data.photos.map((rel) => toAbsoluteUrl(rel));
          slideshowPhotos.splice(0, slideshowPhotos.length, ...absPhotos);
          while (slideshowPhotoMeta.length < absPhotos.length) {
            slideshowPhotoMeta.push({ rotateDeg: 0 });
          }
        }
      })
      .catch(() => {});
  }
}

export default ANNIVERSARY_MEDIA;
