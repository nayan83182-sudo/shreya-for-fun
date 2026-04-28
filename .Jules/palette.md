## 2026-04-28 - 3D WebGL Accessibility
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are entirely opaque to screen readers by default, rendering 3D visualizations invisible to users relying on assistive technology.
**Action:** Always wrap purely visual 3D `<Canvas>` elements in a container with `role="img"` and a descriptive `aria-label` that explains the visualization.
