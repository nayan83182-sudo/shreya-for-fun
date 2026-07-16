## 2024-05-24 - Canvas Accessibility Pattern
**Learning:** React Three Fiber `<Canvas>` elements are inherently invisible to screen readers and lack keyboard focus, effectively hiding the entire 3D experience from assistive technology.
**Action:** Always wrap purely visual `<Canvas>` elements in a structural container with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and custom focus indicators (`focus-visible:ring-2 focus-visible:outline-none`) to ensure keyboard navigability.
