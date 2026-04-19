## 2024-05-18 - 3D Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of purely visual `<Canvas>` elements to explain the visualization.
