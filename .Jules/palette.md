## 2025-02-19 - Added Screen Reader Context to WebGL Canvas
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. Screen reader users can completely miss visual context in 3D scenes if they aren't explicitly described.
**Action:** Add `role="img"` and a descriptive `aria-label` to the wrapper element of purely visual `<Canvas>` elements to explain the visualization.
