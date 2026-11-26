import fs from 'node:fs';
import path from 'node:path';
import { expect } from '@playwright/test';
import { diffImages } from './image-diff.mjs';

/**
 * Compara dos listas de capturas, guarda las que difieren y devuelve un resumen.
 * Falla si la proporción de píxeles distintos supera `maxRatio`.
 */
export function compareShots(testInfo, name, expected, actual, { outDir, maxRatio = 0.0002 } = {}) {
  expect(actual.length, 'mismo número de tramos').toBe(expected.length);
  fs.mkdirSync(outDir, { recursive: true });

  let mismatched = 0;
  let pixels = 0;
  const bad = [];
  expected.forEach((shot, index) => {
    const result = diffImages(shot, actual[index]);
    mismatched += result.mismatched;
    pixels += result.width * result.height;
    if (result.mismatched > 0) {
      const base = path.join(outDir, `${name}-${index}`);
      fs.writeFileSync(`${base}-diff.png`, result.diff);
      fs.writeFileSync(`${base}-prototipo.png`, shot);
      fs.writeFileSync(`${base}-implementacion.png`, actual[index]);
      bad.push(`${index}:${result.mismatched}`);
    }
  });

  testInfo.annotations.push({
    type: 'diff',
    description: `${((mismatched / pixels) * 100).toFixed(4)} % (${mismatched} px de ${pixels}) · tramos distintos: ${bad.join(',') || 'ninguno'}`
  });
  expect(mismatched / pixels).toBeLessThanOrEqual(maxRatio);
}
