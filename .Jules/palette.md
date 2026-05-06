## 2024-05-18 - 3D Canvas Accessibility
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are completely opaque to screen readers by default, leaving vision-impaired users without context for visual experiences.
**Action:** Always wrap purely visual `<Canvas>` elements in a container with `role="img"` and a descriptive `aria-label` explaining the 3D visualization.