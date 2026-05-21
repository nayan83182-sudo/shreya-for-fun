## 2026-05-21 - [ThreeJS/React Three Fiber Canvas Accessibility]
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are entirely opaque to screen readers by default, leaving visual-only content inaccessible.
**Action:** Always add `role="img"` and a descriptive `aria-label` to the wrapper element of purely visual `<Canvas>` components to ensure the visualization is announced to assistive technologies.
