## 2024-05-24 - Accessibility for 3D Elements
**Learning:** ThreeJS and React Three Fiber canvases are opaque to screen readers by default. Screen reader users will not understand what the canvas represents unless explicit labels are provided.
**Action:** Always add `role="img"` and a descriptive `aria-label` to the wrapper `div` of purely visual `<Canvas>` elements to explain the visualization.
