## 2025-02-20 - Accessible 3D Canvas
**Learning:** Purely visual `<Canvas>` elements from React Three Fiber are invisible to screen readers and keyboard navigation by default, requiring wrapper elements to provide context.
**Action:** Always wrap `<Canvas>` elements in a container with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and `focus-visible` styles to ensure full accessibility and keyboard navigability.
