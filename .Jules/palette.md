## 2024-05-24 - Accessible 3D Canvas Container
**Learning:** Purely visual WebGL/Canvas elements (like React Three Fiber) are invisible to screen readers and lack native keyboard focus, leaving visually impaired and keyboard-only users without context for large visual areas.
**Action:** Always wrap visual `<Canvas>` components in a container with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and explicit focus styles (e.g., `focus-visible:ring-2 focus-visible:outline-none`) to ensure structural context and keyboard accessibility.
