## 2024-07-14 - Canvas Accessibility
**Learning:** 3D webGL `<Canvas>` elements are inherently inaccessible to screen readers and keyboard users as they render to a single un-tabbable node.
**Action:** Always wrap `<Canvas>` elements in a container with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and explicit focus styles (`focus-visible:outline-none focus-visible:ring-2`) to provide a focusable, described region for AT users.
