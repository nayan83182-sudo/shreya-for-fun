## 2024-05-24 - 3D Canvas Screen Reader Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default.
**Action:** Always add an explicit descriptive aria-label and role="img" to the wrapper div of a purely visual Canvas element to explain the visualization.