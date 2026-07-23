## 2024-05-30 - 3D Canvas Accessibility
**Learning:** Purely visual `<Canvas>` elements from React Three Fiber are invisible to screen readers and lack keyboard focus, which breaks accessibility for 3D components like AetherforgeScene.
**Action:** Always wrap `<Canvas>` elements in a container with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and `focus-visible:outline-none focus-visible:ring-2` to ensure keyboard and screen reader accessibility.
