/** Atajos de consulta del DOM. */
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

/**
 * Registra un listener y devuelve la función que lo elimina.
 * Los módulos acumulan estas funciones para poder desmontarse sin dejar listeners huérfanos.
 */
export function listen(target, type, handler, options) {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler, options);
}

/** Agrupa funciones de limpieza (listeners, timers, observers) para ejecutarlas juntas. */
export function createDisposer() {
  const tasks = [];
  return {
    add(task) {
      tasks.push(task);
      return task;
    },
    dispose() {
      while (tasks.length) tasks.pop()();
    }
  };
}
