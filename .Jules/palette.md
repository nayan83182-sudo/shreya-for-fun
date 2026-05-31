## 2024-05-31 - [3D Canvas Screen Reader Accessibility]
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. Purely visual 3D elements lack inherent semantic meaning, rendering them invisible or confusing to assistive technologies.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element to explain the visualization.
