## 2026-05-15 - 3D Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default, making 3D visualizations completely inaccessible to users relying on assistive technologies.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element to provide context about the visualization.
