## 2024-05-18 - 3D Canvas Accessibility
**Learning:** To ensure full keyboard accessibility for purely visual `<Canvas>` elements (like those in React Three Fiber), include `tabIndex={0}` and explicit focus states (e.g., `focus-visible:ring-2`, `focus-visible:outline-none`) on the wrapper element alongside its `role="img"` and `aria-label`.
**Action:** Always wrap R3F Canvas components with accessible HTML elements since WebGL contents are opaque to screen readers and keyboard navigation by default.
