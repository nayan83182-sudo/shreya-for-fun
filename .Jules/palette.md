## 2024-05-10 - 3D Canvas Accessibility
**Learning:** ThreeJS and React Three Fiber canvases are opaque to screen readers by default, leaving visual experiences completely inaccessible.
**Action:** Always wrap purely visual `<Canvas>` elements in a container with `role="img"` and a descriptive `aria-label` explaining the visualization.
