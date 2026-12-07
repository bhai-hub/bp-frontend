# Super Admin Dashboard Redesign

Updated files:
- `app/admin/page.tsx` — refined Super Admin dashboard layout and grouped overview/financial metric cards.
- `components/DashboardLayout.tsx` — added an opt-in `variant="superAdmin"` shell so the new navy sidebar/topbar styling is limited to the Super Admin dashboard.
- `app/globals.css` — added responsive, scoped Super Admin dashboard styles.

Preserved:
- Existing dashboard API request and metric bindings.
- Organization directory data and View Details links.
- Audit trail data.
- BP purchase modal and purchase API action.
- Accessibility, Public Site, Swagger API, and logout actions.
- Login page and other HR/Employee portal layouts.

Run locally:
1. Extract this ZIP.
2. Keep your existing `.env.local`.
3. Replace your local project with these files (or copy the project contents).
4. Stop the dev server, delete `.next`, then run `npm run dev`.
5. Visit `http://localhost:3000/admin`.
