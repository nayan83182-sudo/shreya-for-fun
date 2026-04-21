## 2026-04-21 - React Three Fiber Canvas Accessibility
**Learning:** React Three Fiber (Three.js) canvases are entirely opaque to screen readers by default, rendering 3D visual experiences completely inaccessible to visually impaired users who rely on assistive technologies.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element to provide a textual explanation of the visualization.
