## 2024-05-18 - 3D Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber `<Canvas>` elements are inherently opaque to screen readers, rendering interactive or purely visual 3D elements invisible to assistive technologies.
**Action:** Always wrap a purely visual `<Canvas>` element in a container with `role="img"` and a descriptive `aria-label` to provide context to screen reader users about the 3D visualization.
