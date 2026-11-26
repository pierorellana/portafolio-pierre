import { toMarkup } from './html.js';

/**
 * Reconciliación mínima del DOM.
 *
 * Compara el contenido actual de un contenedor con un HTML nuevo y solo modifica lo que cambió.
 * Los nodos existentes (mismo tipo y misma posición) se reutilizan: así se conservan las
 * transiciones CSS en curso, el foco, el hover y la posición de scroll, y las animaciones de
 * entrada solo se reproducen en nodos nuevos. Es el mismo comportamiento que el runtime del prototipo.
 */

const isSameKind = (a, b) =>
  a.nodeType === b.nodeType && (a.nodeType !== Node.ELEMENT_NODE || a.tagName === b.tagName);

function syncAttributes(current, next) {
  for (let i = current.attributes.length - 1; i >= 0; i -= 1) {
    const { name } = current.attributes[i];
    if (!next.hasAttribute(name)) current.removeAttribute(name);
  }
  for (const { name, value } of next.attributes) {
    if (current.getAttribute(name) !== value) current.setAttribute(name, value);
  }
}

function morphChildren(parent, next) {
  const currentNodes = Array.from(parent.childNodes);
  const nextNodes = Array.from(next.childNodes);

  nextNodes.forEach((nextNode, index) => {
    const currentNode = currentNodes[index];
    if (!currentNode) {
      parent.appendChild(nextNode);
    } else if (!isSameKind(currentNode, nextNode)) {
      parent.replaceChild(nextNode, currentNode);
    } else if (currentNode.nodeType === Node.TEXT_NODE) {
      if (currentNode.nodeValue !== nextNode.nodeValue) currentNode.nodeValue = nextNode.nodeValue;
    } else if (currentNode.nodeType === Node.ELEMENT_NODE) {
      syncAttributes(currentNode, nextNode);
      morphChildren(currentNode, nextNode);
    }
  });

  for (let i = currentNodes.length - 1; i >= nextNodes.length; i -= 1) {
    parent.removeChild(currentNodes[i]);
  }
}

/**
 * Actualiza `host` para que su contenido coincida con `markup`:
 * el resultado de html`` o un array de ellos (el texto plano se escapa).
 */
export function morph(host, markup) {
  const template = document.createElement('template');
  template.innerHTML = toMarkup(markup);
  morphChildren(host, template.content);
}
