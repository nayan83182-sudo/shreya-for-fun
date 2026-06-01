## 2025-02-14 - A11y for WebGL 3D Canvas
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. Screen readers treat them as empty or completely ignore them.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element so that screen readers can communicate the visualization to the user.