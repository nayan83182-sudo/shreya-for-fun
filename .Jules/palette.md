## 2024-05-03 - 3D Canvas Accessibility
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are opaque to screen readers by default, making purely visual 3D experiences inaccessible.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element so that the visualization is properly described to screen-reader users.
