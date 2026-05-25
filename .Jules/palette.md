## 2024-05-25 - Accessibility for purely visual 3D Canvas
**Learning:** Three.js and React Three Fiber canvases are opaque to screen readers by default. Screen readers will not announce anything regarding what is going on within a 3D visualization.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element to clearly explain the visualization for screen reader users.
