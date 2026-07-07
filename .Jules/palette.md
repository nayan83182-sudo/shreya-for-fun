## 2025-02-28 - 3D Canvas Accessibility
**Learning:** Purely visual 3D components built with React Three Fiber lack inherent accessibility metadata, making them invisible and inaccessible to keyboard and screen reader users.
**Action:** Always wrap visual `<Canvas>` elements in a container with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and explicit focus states (`focus-visible:ring-2 focus-visible:outline-none`) to ensure accessibility.
