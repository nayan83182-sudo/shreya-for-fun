## 2026-05-26 - 3D Canvas Accessibility
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are opaque to screen readers by default, leaving purely visual elements inaccessible.
**Action:** Always wrap a purely visual `<Canvas>` element in a `<div>` with an explicit `role="img"` and a descriptive `aria-label` to ensure the visualization can be understood by screen reader users.
