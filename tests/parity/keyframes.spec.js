import { test, expect } from '@playwright/test';
import { proto, mine } from '../helpers/sites.js';

/**
 * Las 16 animaciones del prototipo deben existir con los mismos fotogramas (duración, easing y
 * retardos se verifican en computed.spec.js a través de animation-*).
 */
const EXPECTED = [
  'pulse',
  'rise',
  'fadeIn',
  'float',
  'cardIn',
  'chipIn',
  'chipIn2',
  'dockIn',
  'dockInM',
  'ovIn',
  'ovOut',
  'sheetIn',
  'sheetOut',
  'swapIn',
  'swapIn2',
  'galIn'
];

async function readKeyframes(page, url) {
  await page.goto(url);
  return page.evaluate(() => {
    const found = {};
    const visit = (rules) => {
      for (const rule of rules) {
        if (rule instanceof CSSKeyframesRule) {
          found[rule.name] = Array.from(rule.cssRules)
            .map((frame) => `${frame.keyText}{${frame.style.cssText.replace(/\s+/g, ' ').trim()}}`)
            .join('');
        } else if (rule.cssRules) {
          visit(rule.cssRules);
        }
      }
    };
    for (const sheet of document.styleSheets) {
      try {
        visit(sheet.cssRules);
      } catch {
        /* hoja de otro origen */
      }
    }
    return found;
  });
}

test('keyframes idénticos a los del prototipo', async ({ page }) => {
  const original = await readKeyframes(page, proto.url);
  const current = await readKeyframes(page, mine.url);

  expect(Object.keys(original).sort()).toEqual([...EXPECTED].sort());
  expect(Object.keys(current).sort()).toEqual([...EXPECTED].sort());
  for (const name of EXPECTED) expect(current[name], `@keyframes ${name}`).toBe(original[name]);
});
