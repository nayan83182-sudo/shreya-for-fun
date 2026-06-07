## 2024-06-25 - React Three Fiber Canvas Accessibility
**Learning:** ThreeJS and React Three Fiber canvases are completely opaque to screen readers by default. Natively they provide no semantic meaning or description to assistive technologies.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper `div` of a purely visual `<Canvas>` element to explain the visualization.
