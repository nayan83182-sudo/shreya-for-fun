## 2026-05-11 - Added accessible ARIA labels for ThreeJS Canvas element
**Learning:** ThreeJS and React Three Fiber canvases are opaque to screen readers by default. They require explicit descriptive aria-labels and `role="img"` on wrapper divs to communicate what purely visual 3D visualizations represent.
**Action:** Always add an explicit descriptive aria-label and role to purely visual Canvas wrapper elements.
