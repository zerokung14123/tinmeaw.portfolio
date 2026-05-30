# Project Folder Structure

```txt
tinmeawfoto/
+-- app/
|   +-- api/
|   |   +-- auth/
|   |   |   +-- login/route.js
|   |   |   +-- logout/route.js
|   |   |   +-- pin/route.js
|   |   +-- bookings/route.js
|   |   +-- calendar/route.js
|   |   +-- gallery/route.js
|   |   +-- settings/route.js
|   +-- admin/
|   |   +-- dashboard/page.js
|   |   +-- layout.js
|   |   +-- login/page.js
|   |   +-- pin/page.js
|   |   +-- schedule/page.js
|   |   +-- settings/page.js
|   +-- globals.css
|   +-- layout.js
|   +-- page.js
+-- components/
|   +-- admin/
|   |   +-- AddJobModal.jsx
|   |   +-- AdminShell.jsx
|   |   +-- AlertsPanel.jsx
|   |   +-- KpiCards.jsx
|   |   +-- RevenuePieChart.jsx
|   |   +-- ScheduleTable.jsx
|   +-- public/
|   |   +-- BookingCalendar.jsx
|   |   +-- BookingModal.jsx
|   |   +-- Gallery.jsx
|   |   +-- Hero.jsx
|   |   +-- JobStatusTracker.jsx
|   +-- ui/
|       +-- Button.jsx
|       +-- Field.jsx
|       +-- Modal.jsx
|       +-- Section.jsx
+-- lib/
|   +-- auth.js
|   +-- firebase.js
|   +-- firebaseAdmin.js
|   +-- googleService.js
|   +-- serviceKey.js
+-- middleware.js
+-- .env.local.example
+-- jsconfig.json
+-- next.config.mjs
+-- package.json
+-- postcss.config.mjs
+-- tailwind.config.js
```

The public SPA and admin management modules are intentionally listed here but not implemented until the next prompt.
