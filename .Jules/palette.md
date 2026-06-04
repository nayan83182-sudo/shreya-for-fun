## 2025-06-04 - Three.js Canvas Screen Reader Accessibility
**Learning:** Three.js and React Three Fiber `<Canvas>` elements are completely opaque to screen readers by default, leaving vision-impaired users without context for 3D visual elements.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper `div` of purely visual `<Canvas>` components so screen readers can announce the visualization.
