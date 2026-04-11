## 2024-05-24 - Accessibility for 3D Elements
**Learning:** Three.js and React Three Fiber canvases are completely opaque to screen readers by default. Relying purely on visual structure excludes users relying on assistive technology from understanding the core experience.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper `div` of purely visual `<Canvas>` elements to ensure screen readers can announce the visualization.
