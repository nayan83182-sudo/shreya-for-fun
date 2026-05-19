## 2026-05-19 - 3D Canvas Screen Reader Accessibility
**Learning:** ThreeJS and React Three Fiber canvases are opaque to screen readers by default, leaving assistive technologies without context for purely visual 3D elements.
**Action:** Always wrap `<Canvas>` elements in a container with `role="img"` and an explicit, descriptive `aria-label` to ensure screen readers can announce the visualization's purpose.
