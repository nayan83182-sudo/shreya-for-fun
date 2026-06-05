## 2025-02-26 - Accessible 3D Canvases
**Learning:** ThreeJS and React Three Fiber canvases are completely opaque to screen readers by default. Screen reader users would navigate past a large, interactive 3D visualization and get absolutely no context about what is there.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper `div` of purely visual `<Canvas>` elements to explain the visualization.
