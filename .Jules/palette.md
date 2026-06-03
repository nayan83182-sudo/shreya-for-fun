## 2024-06-03 - 3D Canvas Accessibility for Aetherforge

**Learning:** Three.js and React Three Fiber `<Canvas>` elements are completely opaque to screen readers by default. In a visual-heavy application like Aetherforge, leaving the main visualizations without context creates a significant accessibility barrier.

**Action:** Always add `role="img"` and a descriptive `aria-label` to the wrapper `div` or container of a purely visual `<Canvas>` element to explain the 3D visualization's meaning and components to screen reader users.
