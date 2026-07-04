## 2024-07-04 - 3D Canvas Accessibility
**Learning:** Purely visual React Three Fiber `<Canvas>` elements are inherently inaccessible to screen readers and keyboard users, hiding interactive 3D content from assistive technologies.
**Action:** Always wrap visual `<Canvas>` elements in a container with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and clear focus states (e.g., `focus-visible:ring-2 focus-visible:outline-none`) to ensure keyboard navigability and screen reader support.
