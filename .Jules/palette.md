## 2024-05-18 - 3D Canvas Screen Reader Accessibility
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are completely opaque to screen readers by default. This makes critical visual interactions or information invisible to assistive technologies.
**Action:** Always ensure the wrapper `div` of purely visual `<Canvas>` elements has an explicit `role="img"` and descriptive `aria-label` to provide context to screen readers.
