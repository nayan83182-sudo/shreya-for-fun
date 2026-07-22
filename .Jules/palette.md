## 2025-01-26 - Accessible 3D Canvas
**Learning:** 3D Canvas elements from React Three Fiber are often purely visual or interactive via pointer, making them inaccessible to screen readers and keyboard users.
**Action:** Added `tabIndex={0}`, `role="img"`, `aria-label`, and `focus-visible:outline-none focus-visible:ring-2` to the Canvas wrapper div to ensure keyboard accessibility, focus indicators, and screen reader announcements.
