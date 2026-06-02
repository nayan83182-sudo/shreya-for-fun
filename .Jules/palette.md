## 2024-05-24 - Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are completely opaque to screen readers by default, breaking basic accessibility for visually impaired users.
**Action:** Always wrap purely visual `<Canvas>` elements in a container with `role="img"` and an explicit, descriptive `aria-label` to provide context for screen readers.
