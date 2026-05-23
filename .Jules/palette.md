## 2026-05-23 - 3D Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. This makes critical visual elements completely invisible to users relying on assistive technologies.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element to explain the visualization.
