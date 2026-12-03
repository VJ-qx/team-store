// Build paths of the workspace screens the Overview links to. Screens not
// converted yet point at the path they will have in the build. Static links
// live in workspace.html; this module builds the per-store ones.

export function storeUrl(id, tab = 'home') {
  return `store.html?id=${encodeURIComponent(id)}&tab=${encodeURIComponent(tab)}`;
}
