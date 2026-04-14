## 2026-04-14 - Accessibility of 3D Canvases
**Learning:** ThreeJS/React Three Fiber `<Canvas>` elements are completely opaque to screen readers by default. Screen reader users will not know what visual content is being displayed, leading to a poorer experience for purely visual elements like immersive 3D backgrounds.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper `div` of a purely visual `<Canvas>` element to explain the visualization.
