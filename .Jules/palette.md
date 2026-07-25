## 2023-10-25 - 3D Canvas Accessibility
**Learning:** Purely visual and interactive `<Canvas>` elements (like those in React Three Fiber) are completely opaque to screen readers and keyboard users by default, hiding the core experience.
**Action:** Always wrap `<Canvas>` elements in a container with `role="img"`, a descriptive `aria-label`, `tabIndex={0}`, and explicit focus rings (`focus-visible:outline-none focus-visible:ring-2`) to ensure full accessibility and discoverability.
