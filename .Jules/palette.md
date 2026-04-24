## 2024-04-24 - Accessibility for 3D Canvas Elements
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are inherently opaque to screen readers by default. This makes the visual content entirely inaccessible to users relying on assistive technologies.
**Action:** Always wrap purely visual `<Canvas>` elements with a `div` containing an explicit `role="img"` and a descriptive `aria-label` to provide context and explain the visualization to screen reader users.
