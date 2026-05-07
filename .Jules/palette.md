## 2024-05-15 - React Three Fiber Canvas Accessibility
**Learning:** ThreeJS and React Three Fiber canvases are completely opaque to screen readers by default. This creates a critical accessibility gap for any meaningful 3D visualization.
**Action:** Always add an explicit `role="img"` and a descriptive `aria-label` to the wrapper HTML element (e.g., `<div>`) surrounding a purely visual `<Canvas>` element to ensure screen reader users can understand the context and purpose of the 3D visualization.
