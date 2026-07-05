## 2025-02-27 - React Three Fiber Canvas Accessibility
**Learning:** Purely visual React Three Fiber `<Canvas>` elements lack inherent semantics and keyboard accessibility, preventing screen reader users from discovering the 3D scene.
**Action:** Always wrap the `<Canvas>` in a structural element with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and explicit focus states (`focus-visible:ring-2 focus-visible:outline-none`) to ensure keyboard navigability and screen reader support without breaking WebGL.
