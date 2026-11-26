import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

/**
 * Compara dos PNG (Buffer). Si los tamaños difieren, compara el área común y lo indica en `sizeMismatch`.
 * @returns {{ mismatched: number, ratio: number, width: number, height: number, sizeMismatch: boolean, diff: Buffer, bands: number[] }}
 */
export function diffImages(bufferA, bufferB, { threshold = 0.1, bandHeight = 400 } = {}) {
  const a = PNG.sync.read(bufferA);
  const b = PNG.sync.read(bufferB);
  const width = Math.min(a.width, b.width);
  const height = Math.min(a.height, b.height);
  const crop = (image) => {
    const out = new PNG({ width, height });
    PNG.bitblt(image, out, 0, 0, width, height, 0, 0);
    return out;
  };
  const ca = crop(a);
  const cb = crop(b);
  const diff = new PNG({ width, height });
  const mismatched = pixelmatch(ca.data, cb.data, diff.data, width, height, { threshold });

  // Píxeles distintos por banda vertical: ayuda a localizar la diferencia
  const bands = [];
  for (let y = 0; y < height; y += bandHeight) {
    let count = 0;
    for (let yy = y; yy < Math.min(height, y + bandHeight); yy += 1) {
      for (let x = 0; x < width; x += 1) {
        const i = (yy * width + x) * 4;
        if (diff.data[i] === 255 && diff.data[i + 1] === 0 && diff.data[i + 2] === 0) count += 1;
      }
    }
    bands.push(count);
  }

  return {
    mismatched,
    ratio: mismatched / (width * height),
    width,
    height,
    sizeMismatch: a.width !== b.width || a.height !== b.height,
    diff: PNG.sync.write(diff),
    bands
  };
}
