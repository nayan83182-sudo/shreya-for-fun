## 2026-04-27 - ThreeJS Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are completely opaque to screen readers by default. They do not automatically convey any semantic meaning or structure to assistive technologies.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element so that screen readers can announce the visualization and describe its content to users.
