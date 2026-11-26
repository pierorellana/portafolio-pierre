const QUERY = '(prefers-reduced-motion: reduce)';

/** ¿El usuario pidió reducir el movimiento? (se consulta cada vez: puede cambiar en caliente) */
export const prefersReducedMotion = () =>
  Boolean(window.matchMedia && window.matchMedia(QUERY).matches);

/** Notifica cambios en la preferencia de movimiento. Devuelve la función para cancelar. */
export function onMotionPreferenceChange(callback) {
  if (!window.matchMedia) return () => {};
  const media = window.matchMedia(QUERY);
  const handler = () => callback(media.matches);
  if (media.addEventListener) {
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }
  media.addListener(handler); // Safari < 14
  return () => media.removeListener(handler);
}
