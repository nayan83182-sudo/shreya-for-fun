## 2024-03-24 - Three.js Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. The visualization needs textual representation.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element to explain the visualization.