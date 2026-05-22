## 2026-05-22 - React Three Fiber Canvas Accessibility
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are opaque to screen readers by default, rendering 3D visualizations completely inaccessible to visually impaired users without explicit semantic HTML wrappers.
**Action:** Always wrap purely visual 3D `<Canvas>` components with a container element that includes `role="img"` and a descriptive `aria-label` explaining the visualization's content and purpose.
