import * as THREE from "three";
import type { Lang } from "@/data/portfolio";

export type LanyardTheme = "dark" | "light";

/**
 * Shortest signed angular delta in [-PI, PI] from `current` to `target` (radians).
 */
export function shortestAngleDelta(current: number, target: number): number {
  let delta = (target - current) % (Math.PI * 2);
  if (delta > Math.PI) delta -= Math.PI * 2;
  if (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawSlotPunch(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  isDark: boolean
) {
  const slotW = 330;
  const slotH = 58;
  drawRoundedRect(ctx, cx - slotW / 2, cy - slotH / 2, slotW, slotH, 29);
  ctx.fillStyle = isDark ? "#030305" : "#cfd3da";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.28)" : "rgba(24,24,27,0.24)";
  ctx.stroke();
}

function drawCardBackdrop(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isDark: boolean
) {
  const grad = ctx.createLinearGradient(0, 0, width, height);
  if (isDark) {
    grad.addColorStop(0, "#121216");
    grad.addColorStop(0.5, "#0a0a0d");
    grad.addColorStop(1, "#060608");
  } else {
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.55, "#f5f6f8");
    grad.addColorStop(1, "#eaecf0");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.032)" : "rgba(24,24,27,0.04)";
  ctx.lineWidth = 2;
  const step = 96;
  for (let x = step; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = step; y < height; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Inner crisp hairline frame
  drawRoundedRect(ctx, 56, 56, width - 112, height - 112, 68);
  ctx.lineWidth = 4;
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.18)" : "rgba(24,24,27,0.15)";
  ctx.stroke();
}

function drawBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  height: number,
  color: string
) {
  const widths = [10, 5, 14, 5, 7, 12, 5, 9, 16, 5, 7, 5, 14, 7, 5, 12, 7, 10, 5, 14, 6, 10];
  let cursor = x;
  ctx.fillStyle = color;
  for (let i = 0; i < widths.length; i++) {
    const w = widths[i];
    if (i % 2 === 0) {
      ctx.fillRect(cursor, y, w, height);
    }
    cursor += w + 6;
  }
}

/**
 * High-contrast 2048x512 woven satin-graphite lanyard strap texture with bold, readable monogram.
 */
export function createLanyardStrapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const baseGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    baseGrad.addColorStop(0, "#28282f");
    baseGrad.addColorStop(0.16, "#17171c");
    baseGrad.addColorStop(0.5, "#1d1d23");
    baseGrad.addColorStop(0.84, "#17171c");
    baseGrad.addColorStop(1, "#28282f");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Woven twill diagonal ribs
    ctx.strokeStyle = "rgba(255,255,255,0.055)";
    ctx.lineWidth = 5;
    for (let x = -512; x < canvas.width + 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 256, canvas.height);
      ctx.stroke();
    }

    // Crisp brushed-silver edge rails
    ctx.fillStyle = "rgba(244,244,245,0.58)";
    ctx.fillRect(0, 0, canvas.width, 28);
    ctx.fillRect(0, canvas.height - 28, canvas.width, 28);

    // Bold, uncluttered strap lettering so every character is legible at normal viewing distance
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 132px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("KHOIRUL FAZRI  ·  S.KOM", canvas.width / 2, canvas.height / 2 + 4);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}

/**
 * 2K Retina (2048x2880) Front ID Pass texture with large, high-contrast typography.
 */
export function createCardFrontTexture(
  theme: LanyardTheme,
  lang: Lang,
  photoSrc: string,
  cachedImage: HTMLImageElement | null
): THREE.CanvasTexture {
  const width = 2048;
  const height = 2880;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const isDark = theme === "dark";

  const renderFace = (img: HTMLImageElement | null) => {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, width, height);
    drawCardBackdrop(ctx, width, height, isDark);

    const inkPrimary = isDark ? "#ffffff" : "#09090b";
    const inkSecondary = isDark ? "#e4e4e7" : "#27272a";
    const inkAccent = isDark ? "#d4d4d8" : "#3f3f46";

    // Top Header Bar (Large 70px mono tags flanking the slot punch)
    drawSlotPunch(ctx, width / 2, 152, isDark);

    ctx.font = "700 70px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillStyle = inkSecondary;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText("ID // KF-01", 124, 152);

    ctx.textAlign = "right";
    ctx.fillStyle = inkPrimary;
    ctx.fillText(lang === "id" ? "IPK 3.80" : "GPA 3.80", width - 124, 152);

    // Portrait Frame
    const frameX = 124;
    const frameY = 244;
    const frameW = width - 248;
    const frameH = 1690;

    ctx.save();
    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 48);
    ctx.fillStyle = isDark ? "#18181d" : "#dfe2e8";
    ctx.fill();
    ctx.clip();

    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      const scale = Math.max(frameW / img.naturalWidth, frameH / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const drawX = frameX + (frameW - drawW) / 2;
      const drawY = frameY;
      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      const vignette = ctx.createLinearGradient(0, frameY + frameH * 0.72, 0, frameY + frameH);
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, isDark ? "rgba(6,6,8,0.48)" : "rgba(9,9,11,0.18)");
      ctx.fillStyle = vignette;
      ctx.fillRect(frameX, frameY, frameW, frameH);
    } else {
      ctx.fillStyle = inkAccent;
      ctx.font = "800 240px ui-sans-serif, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("KF", frameX + frameW / 2, frameY + frameH / 2);
    }
    ctx.restore();

    // Portrait Rim
    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 48);
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.24)" : "rgba(24,24,27,0.18)";
    ctx.stroke();

    // High-contrast Location Pill at bottom-left of Portrait
    const badgeLabel = "JAKARTA · ID";
    ctx.font = "700 62px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    const textW = ctx.measureText(badgeLabel).width;
    const pillW = textW + 138;
    const pillH = 104;
    const pillX = frameX + 38;
    const pillY = frameY + frameH - pillH - 38;

    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 24);
    ctx.fillStyle = isDark ? "rgba(9,9,11,0.88)" : "rgba(255,255,255,0.94)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.32)" : "rgba(24,24,27,0.22)";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(pillX + 46, pillY + pillH / 2, 13, 0, Math.PI * 2);
    ctx.fillStyle = inkPrimary;
    ctx.fill();

    ctx.fillStyle = inkPrimary;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(badgeLabel, pillX + 80, pillY + pillH / 2 + 2);

    // Bold Identity Typography Block
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = inkPrimary;
    ctx.font = "800 144px ui-sans-serif, system-ui, -apple-system, sans-serif";
    ctx.fillText("KHOIRUL FAZRI", 124, 2116);

    ctx.fillStyle = inkSecondary;
    ctx.font = "700 84px ui-sans-serif, system-ui, -apple-system, sans-serif";
    ctx.fillText("NURROKHMAN, S.Kom.", 124, 2224);

    // Crisp horizontal rule
    ctx.beginPath();
    ctx.moveTo(124, 2288);
    ctx.lineTo(width - 124, 2288);
    ctx.lineWidth = 3;
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.18)" : "rgba(24,24,27,0.16)";
    ctx.stroke();

    // Two large, ultra-legible role lines
    ctx.fillStyle = inkPrimary;
    ctx.font = "700 78px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText("IT BUSINESS ANALYST", 124, 2394);

    ctx.fillStyle = inkAccent;
    ctx.font = "700 74px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText("DATA & FULL-STACK DEV", 124, 2492);

    // Bottom Barcode + University Seal
    ctx.beginPath();
    ctx.moveTo(124, 2566);
    ctx.lineTo(width - 124, 2566);
    ctx.lineWidth = 3;
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.14)" : "rgba(24,24,27,0.14)";
    ctx.stroke();

    drawBarcode(ctx, 124, 2624, 96, isDark ? "#ffffff" : "#09090b");

    ctx.textAlign = "right";
    ctx.fillStyle = inkPrimary;
    ctx.font = "700 70px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText("TELKOM UNIV", width - 124, 2696);
  };

  renderFace(cachedImage);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.needsUpdate = true;

  if (!cachedImage) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      renderFace(img);
      texture.needsUpdate = true;
    };
    img.src = photoSrc;
  }

  return texture;
}

/**
 * 2K Retina (2048x2880) Back Credential Dossier texture with bold, glanceable typography.
 */
export function createCardBackTexture(
  theme: LanyardTheme,
  lang: Lang
): THREE.CanvasTexture {
  const width = 2048;
  const height = 2880;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  const isDark = theme === "dark";

  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    drawCardBackdrop(ctx, width, height, isDark);

    const inkPrimary = isDark ? "#ffffff" : "#09090b";
    const inkSecondary = isDark ? "#e4e4e7" : "#27272a";
    const inkLabel = isDark ? "#a1a1aa" : "#52525b";
    const ruleColor = isDark ? "rgba(255,255,255,0.18)" : "rgba(24,24,27,0.16)";

    drawSlotPunch(ctx, width / 2, 152, isDark);

    ctx.font = "700 70px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillStyle = inkSecondary;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText(lang === "id" ? "KREDENSIAL" : "CREDENTIALS", 124, 152);

    ctx.textAlign = "right";
    ctx.fillStyle = inkPrimary;
    ctx.fillText("S.KOM", width - 124, 152);

    // Header Name & Degree
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = inkPrimary;
    ctx.font = "800 126px ui-sans-serif, system-ui, -apple-system, sans-serif";
    ctx.fillText("KHOIRUL FAZRI", 124, 370);

    ctx.fillStyle = inkSecondary;
    ctx.font = "700 72px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText(
      lang === "id"
        ? "TELKOM UNIV · IPK 3.80 / 4.00"
        : "TELKOM UNIV · GPA 3.80 / 4.00",
      124,
      472
    );

    // Block 1: Current Internship
    const expRows =
      lang === "id"
        ? [
            {
              tag: "01 / SAAT INI",
              company: "PT Rekayasa Industri",
              role: "Jr. IT Business Analyst",
            },
            {
              tag: "02 / SEBELUMNYA",
              company: "Kominfo Banyumas",
              role: "Data Science · SIHARGA",
            },
          ]
        : [
            {
              tag: "01 / CURRENT ROLE",
              company: "PT Rekayasa Industri",
              role: "Jr. IT Business Analyst",
            },
            {
              tag: "02 / PREVIOUS ROLE",
              company: "Kominfo Banyumas",
              role: "Data Science · SIHARGA",
            },
          ];

    let cursorY = 566;
    for (const row of expRows) {
      ctx.beginPath();
      ctx.moveTo(124, cursorY);
      ctx.lineTo(width - 124, cursorY);
      ctx.lineWidth = 3;
      ctx.strokeStyle = ruleColor;
      ctx.stroke();

      ctx.fillStyle = inkLabel;
      ctx.font = "700 64px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
      ctx.fillText(row.tag, 124, cursorY + 100);

      ctx.fillStyle = inkPrimary;
      ctx.font = "800 98px ui-sans-serif, system-ui, -apple-system, sans-serif";
      ctx.fillText(row.company, 124, cursorY + 220);

      ctx.fillStyle = inkSecondary;
      ctx.font = "600 76px ui-sans-serif, system-ui, -apple-system, sans-serif";
      ctx.fillText(row.role, 124, cursorY + 318);

      cursorY += 404;
    }

    // Block 3: Core Tech Stack Grid (2x3 large high-contrast pills)
    ctx.beginPath();
    ctx.moveTo(124, cursorY);
    ctx.lineTo(width - 124, cursorY);
    ctx.lineWidth = 3;
    ctx.strokeStyle = ruleColor;
    ctx.stroke();

    ctx.fillStyle = inkLabel;
    ctx.font = "700 64px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText("03 / CORE STACK", 124, cursorY + 100);

    const stackItems = [
      "Next.js",
      "TypeScript",
      "Python",
      "PostgreSQL",
      "Flask / Rust",
      "Tableau / ML",
    ];
    const colGap = 36;
    const rowGap = 32;
    const chipW = (width - 248 - colGap) / 2;
    const chipH = 128;
    const gridTop = cursorY + 148;

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 68px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

    for (let i = 0; i < stackItems.length; i++) {
      const col = i % 2;
      const r = Math.floor(i / 2);
      const cx = 124 + col * (chipW + colGap);
      const cy = gridTop + r * (chipH + rowGap);

      drawRoundedRect(ctx, cx, cy, chipW, chipH, 26);
      ctx.fillStyle = isDark ? "rgba(255,255,255,0.07)" : "rgba(24,24,27,0.055)";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = isDark ? "rgba(255,255,255,0.22)" : "rgba(24,24,27,0.18)";
      ctx.stroke();

      ctx.fillStyle = inkPrimary;
      ctx.fillText(stackItems[i], cx + chipW / 2, cy + chipH / 2 + 2);
    }

    // Bottom Verification Seal + Handle
    const boxY = 2248;
    const boxH = 490;
    drawRoundedRect(ctx, 124, boxY, width - 248, boxH, 40);
    ctx.fillStyle = isDark ? "rgba(255,255,255,0.05)" : "rgba(24,24,27,0.045)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = ruleColor;
    ctx.stroke();

    // Crisp 7x7 geometric data-matrix seal
    const cell = 34;
    const stepCell = 42;
    const matrixX = 196;
    const matrixY = boxY + 98;
    const pattern = [
      1, 1, 1, 1, 1, 0, 1,
      1, 0, 0, 0, 1, 1, 0,
      1, 0, 1, 0, 1, 0, 1,
      1, 0, 0, 0, 1, 1, 1,
      1, 1, 1, 1, 1, 0, 0,
      0, 1, 0, 1, 0, 1, 1,
      1, 1, 0, 1, 1, 0, 1,
    ];
    ctx.fillStyle = inkPrimary;
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (pattern[r * 7 + c]) {
          ctx.fillRect(matrixX + c * stepCell, matrixY + r * stepCell, cell, cell);
        }
      }
    }

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = inkPrimary;
    ctx.font = "800 84px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText("@KhoirulFazri", 564, boxY + 194);

    ctx.fillStyle = inkSecondary;
    ctx.font = "600 72px ui-sans-serif, system-ui, -apple-system, sans-serif";
    ctx.fillText("github.com/KhoirulFazri", 564, boxY + 294);

    ctx.fillStyle = inkLabel;
    ctx.font = "700 66px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
    ctx.fillText(
      lang === "id" ? "JAKARTA · 10 STUDI KASUS" : "JAKARTA · 10 CASE STUDIES",
      564,
      boxY + 392
    );
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  texture.needsUpdate = true;
  return texture;
}
