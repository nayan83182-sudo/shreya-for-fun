## 2024-05-18 - 3D Element Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are completely opaque to screen readers by default. Screen reader users get absolutely no feedback about the visual element.
**Action:** Always wrap purely visual `<Canvas>` elements in a container with `role="img"` and a highly descriptive `aria-label` explaining the visual context.
