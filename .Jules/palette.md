## 2025-06-30 - Accessible 3D Visualizations
**Learning:** ThreeJS and React Three Fiber canvases are entirely opaque to screen readers and keyboard navigation by default, making complex visual representations inaccessible to disabled users.
**Action:** When working with a purely visual `<Canvas>` element, wrap it in a container `div` and apply `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and distinct focus rings (`focus-visible:ring-2 focus-visible:outline-none`) to ensure keyboard navigability and screen reader support.
