/**
 * Authentic 1991 Amiga / VGA DOS (Gobliins-era) pixel-art processor.
 * Converts smooth high-resolution backdrops and sprites into crisp,
 * Bayer 4x4 ordered-dithered pixel art with limited retro color steps,
 * hard 1-bit alpha transparency, and optional 1px dark chromatic ink outlines.
 */

export const PIXEL_W = 1280;
export const PIXEL_H = 720;

// Classic 4x4 ordered Bayer dithering matrix normalized to [-0.5, +0.5]
const BAYER_4X4: number[] = [
  0 / 16 - 0.5,
  8 / 16 - 0.5,
  2 / 16 - 0.5,
  10 / 16 - 0.5,
  12 / 16 - 0.5,
  4 / 16 - 0.5,
  14 / 16 - 0.5,
  6 / 16 - 0.5,
  3 / 16 - 0.5,
  11 / 16 - 0.5,
  1 / 16 - 0.5,
  9 / 16 - 0.5,
  15 / 16 - 0.5,
  7 / 16 - 0.5,
  13 / 16 - 0.5,
  5 / 16 - 0.5,
];

function clamp255(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : v;
}

/**
 * Boosts chroma slightly so quantized colors stay vibrant like classic VGA games
 * instead of collapsing into muddy gray-brown.
 */
function boostSaturation(
  r: number,
  g: number,
  b: number,
  satFactor: number,
  contrastFactor: number
): [number, number, number] {
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  let nr = lum + (r - lum) * satFactor;
  let ng = lum + (g - lum) * satFactor;
  let nb = lum + (b - lum) * satFactor;

  nr = (nr - 128) * contrastFactor + 128;
  ng = (ng - 128) * contrastFactor + 128;
  nb = (nb - 128) * contrastFactor + 128;
  return [clamp255(nr), clamp255(ng), clamp255(nb)];
}

/**
 * Quantizes a room backdrop to a crisp 426x240 Gobliins-style pixel-art canvas
 * using ordered Bayer 4x4 dithering and per-channel VGA color stepping.
 */
export function pixelizeRoomBackdrop(img: HTMLImageElement): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = PIXEL_W;
  c.height = PIXEL_H;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, PIXEL_W, PIXEL_H);

  const imgData = ctx.getImageData(0, 0, PIXEL_W, PIXEL_H);
  const d = imgData.data;

  // Modern HD pixel-art stepped feel: rich 16 levels per channel with subtle fine Bayer texture
  const levels = 16;
  const step = 255 / (levels - 1);
  const ditherSpread = step * 0.26;

  for (let y = 0; y < PIXEL_H; y++) {
    const rowOff = (y & 3) * 4;
    for (let x = 0; x < PIXEL_W; x++) {
      const idx = (y * PIXEL_W + x) * 4;
      const bayer = BAYER_4X4[rowOff + (x & 3)];
      const [br, bg, bb] = boostSaturation(d[idx], d[idx + 1], d[idx + 2], 1.12, 1.04);

      const qr = Math.round(clamp255(br + bayer * ditherSpread) / step) * step;
      const qg = Math.round(clamp255(bg + bayer * ditherSpread) / step) * step;
      const qb = Math.round(clamp255(bb + bayer * ditherSpread) / step) * step;

      d[idx] = Math.round(qr);
      d[idx + 1] = Math.round(qg);
      d[idx + 2] = Math.round(qb);
      d[idx + 3] = 255;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return c;
}

/**
 * Downscales and hard-quantizes a raster sprite into crisp pixel art with:
 * - hard 1-bit alpha transparency (zero blurry edge halo!)
 * - ordered subtle dithering so smooth props match the Gobliins room palette
 * - optional 1px dark chromatic ink outline (#0C0818) around opaque pixels
 */
export function pixelizeSprite(
  src: HTMLCanvasElement,
  targetMaxDim: number,
  options?: {
    addOutline?: boolean;
    outlineColor?: [number, number, number];
    levels?: number;
    preserveRawPixelArt?: boolean;
  }
): HTMLCanvasElement {
  const addOutline = options?.addOutline ?? true;
  const [or, og, ob] = options?.outlineColor ?? [12, 8, 24];
  const levels = options?.levels ?? 8;
  const preserveRaw = options?.preserveRawPixelArt ?? false;

  const maxSide = Math.max(src.width, src.height);
  const scale = maxSide > targetMaxDim ? targetMaxDim / maxSide : 1;
  const w = Math.max(6, Math.round(src.width * scale));
  const h = Math.max(6, Math.round(src.height * scale));
  const pad = addOutline ? 1 : 0;

  const out = document.createElement('canvas');
  out.width = w + pad * 2;
  out.height = h + pad * 2;
  const ctx = out.getContext('2d', { willReadFrequently: true })!;
  ctx.imageSmoothingEnabled = !preserveRaw;
  if (!preserveRaw) {
    ctx.imageSmoothingQuality = 'medium';
  }
  ctx.drawImage(src, 0, 0, src.width, src.height, pad, pad, w, h);

  const imgData = ctx.getImageData(0, 0, out.width, out.height);
  const d = imgData.data;
  const totalW = out.width;
  const totalH = out.height;

  const step = 255 / (levels - 1);
  const ditherSpread = preserveRaw ? 0 : step * 0.42;

  for (let y = 0; y < totalH; y++) {
    const rowOff = (y & 3) * 4;
    for (let x = 0; x < totalW; x++) {
      const idx = (y * totalW + x) * 4;
      const a = d[idx + 3];
      // Hard 1-bit pixel alpha!
      if (a < 115) {
        d[idx + 3] = 0;
        continue;
      }
      d[idx + 3] = 255;

      if (!preserveRaw) {
        const bayer = BAYER_4X4[rowOff + (x & 3)];
        const [br, bg, bb] = boostSaturation(d[idx], d[idx + 1], d[idx + 2], 1.18, 1.06);
        d[idx] = Math.round(Math.round(clamp255(br + bayer * ditherSpread) / step) * step);
        d[idx + 1] = Math.round(Math.round(clamp255(bg + bayer * ditherSpread) / step) * step);
        d[idx + 2] = Math.round(Math.round(clamp255(bb + bayer * ditherSpread) / step) * step);
      }
    }
  }

  if (addOutline) {
    const alphaSnapshot = new Uint8Array(totalW * totalH);
    for (let i = 0; i < totalW * totalH; i++) {
      alphaSnapshot[i] = d[i * 4 + 3];
    }
    for (let y = 0; y < totalH; y++) {
      for (let x = 0; x < totalW; x++) {
        const i = y * totalW + x;
        if (alphaSnapshot[i] > 0) continue;
        const neighbor =
          (x > 0 && alphaSnapshot[i - 1] > 0) ||
          (x < totalW - 1 && alphaSnapshot[i + 1] > 0) ||
          (y > 0 && alphaSnapshot[i - totalW] > 0) ||
          (y < totalH - 1 && alphaSnapshot[i + totalW] > 0);
        if (neighbor) {
          const p = i * 4;
          d[p] = or;
          d[p + 1] = og;
          d[p + 2] = ob;
          d[p + 3] = 255;
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return out;
}
