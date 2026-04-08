## 2024-05-15 - React Three Fiber Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. They offer no built-in semantic meaning or accessibility tree for visually impaired users.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element to explain the visualization.