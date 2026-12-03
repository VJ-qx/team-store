// Small DOM helpers: clone a <template> and look up its [data-ref] nodes.

export function cloneTemplate(id) {
  const template = document.getElementById(id);
  return template.content.firstElementChild.cloneNode(true);
}

// Map of data-ref name → element inside root (root itself included).
export function refs(root) {
  const map = {};
  const nodes = [root, ...root.querySelectorAll('[data-ref]')];
  nodes.forEach((node) => {
    if (node.dataset && node.dataset.ref) map[node.dataset.ref] = node;
  });
  return map;
}

// Sets an avatar's monogram and, when the store has one, its team color.
export function fillAvatar(element, name, color) {
  element.textContent = name;
  if (color) element.style.setProperty('--avatar-color', color);
}
