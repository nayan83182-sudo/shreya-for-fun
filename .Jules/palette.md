## 2024-05-10 - 3D Canvas Accessibility
**Learning:** React Three Fiber `<Canvas>` elements are completely opaque to screen readers by default. Providing context for visually impaired users requires explicit ARIA roles and labels on a wrapper element.
**Action:** Always wrap purely visual 3D scenes in a `<div role="img" aria-label="Description">` to explain the visualization.
