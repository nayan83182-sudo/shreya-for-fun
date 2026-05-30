## 2026-05-30 - WebGL/Canvas Accessibility in React Three Fiber
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are completely opaque to screen readers by default. Since they are used for visual cinematic experiences, they must be explicitly described.
**Action:** Always wrap purely visual 3D `<Canvas>` elements in a container with `role="img"` and a descriptive `aria-label` explaining the visualization.
