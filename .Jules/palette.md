## 2024-06-09 - [3D Canvas Accessibility]
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. This application relies heavily on purely visual 3D elements for its cinematic sci-fi aesthetic.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element to explain the visualization.
