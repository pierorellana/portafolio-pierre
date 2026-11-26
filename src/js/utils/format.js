/** Número con cero a la izquierda: 4 → «04». */
export const pad = (n) => (n < 10 ? '0' : '') + n;

/**
 * Longitud de la palabra más larga (mínimo 6). Se usa como `--fit` para que los títulos
 * gigantes de las tarjetas y del detalle nunca partan una palabra ni se desborden.
 */
export const longestWord = (text) =>
  Math.max(
    6,
    ...String(text)
      .split(/\s+/)
      .map((word) => word.length)
  );
