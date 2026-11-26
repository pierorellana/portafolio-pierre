/**
 * Cambios de viewport compartidos.
 *
 * Un único listener de resize/orientationchange (limitado a un fotograma) notifica a los módulos que
 * dependen del tamaño: medición del rotador del hero, accesibilidad de las galerías con scroll, etc.
 */
const subscribers = new Set();
let frame = null;
let attached = false;

function notify() {
  frame = null;
  const size = { width: window.innerWidth, height: window.innerHeight };
  subscribers.forEach((callback) => callback(size));
}

function schedule() {
  if (frame !== null) return;
  frame = requestAnimationFrame(notify);
}

function attach() {
  if (attached) return;
  attached = true;
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('orientationchange', schedule, { passive: true });
}

function detach() {
  if (!attached || subscribers.size) return;
  attached = false;
  window.removeEventListener('resize', schedule);
  window.removeEventListener('orientationchange', schedule);
  if (frame !== null) cancelAnimationFrame(frame);
  frame = null;
}

/** Suscribe `callback` a los cambios de tamaño. Devuelve la función para cancelar. */
export function onViewportChange(callback) {
  subscribers.add(callback);
  attach();
  return () => {
    subscribers.delete(callback);
    detach();
  };
}
