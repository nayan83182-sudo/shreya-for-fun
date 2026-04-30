## 2025-02-27 - 3D Canvas Accessibility
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements render as an opaque `<canvas>` element in the DOM, which makes purely visual 3D elements completely invisible to screen readers without descriptive context.
**Action:** Always add `role="img"` and an explicit, descriptive `aria-label` to the wrapper div of any visual 3D `<Canvas>` element to ensure screen readers can announce its presence and meaning.
