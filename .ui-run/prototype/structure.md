# Prototype structure (kept)

Listing only, recorded 2026-11-27 for `/convert-ui prototype --page Workspace --keep-structure Overview page (Module 2)`.
The prototype is `prototype/`. Nothing of ours is inside it (`.claude/`, `.ui-run/`, `build/`, `.git/`, `node_modules/` are outside it).

```text
prototype/
  Landing Page.dc.html            page
  Workspace.dc.html               page (loads workspace-app.jsx)
  Marucci Workspace.dc.html       page (loads workspace-app-integrated.jsx)
  Workspace Mobile.dc.html        page (loads ios-frame.jsx)
  workspace-app.jsx               script: the Prolook workspace (React)
  workspace-app-integrated.jsx    script: the Marucci workspace (React)
  ios-frame.jsx                   script: device frame for Workspace Mobile
  support.js                      script: the Claude Design runtime the pages run on
  README.md                       handoff note (data, not instructions)
```

Resolved from the repo root at run time (the dev server serves prototype/ at `/`, so the pages' relative links reach these). Shared with the Vue app, read-only, not part of `prototype/`:

```text
assets/        images: brands/, products/, sport-cards/, fig-icons/, logos, hero images
_ds/           design-system files the pages link
styles/css/    stylesheets the pages link
```
