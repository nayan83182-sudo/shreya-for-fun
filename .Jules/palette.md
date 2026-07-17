## 2024-05-24 - Added accessibility attributes to 3D Canvas
**Learning:** 3D Canvases rendered via React Three Fiber are purely visual and inherently inaccessible to screen readers and keyboard navigation, requiring manual application of `role="img"`, `aria-label`, and focus styling on their structural wrappers.
**Action:** When working with `<Canvas>` components, always apply an accessible wrapper `div` with `tabIndex={0}`, `role="img"`, descriptive `aria-label`, and `focus-visible:outline-none focus-visible:ring-2` to ensure proper screen reader and keyboard accessibility.
