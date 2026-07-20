## 2024-07-20 - WebGL Canvas Accessibility
**Learning:** Purely visual WebGL elements like `<Canvas>` are invisible to screen readers and inaccessible via keyboard navigation by default.
**Action:** Always wrap `<Canvas>` elements with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and explicit focus styles (`focus-visible:ring-2 focus-visible:outline-none`) to provide both structural semantics and keyboard visibility.
