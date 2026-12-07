# Brownie Points Login Page Redesign

## Updated files
- `app/login/page.tsx` — refreshed the login page layout and visual hierarchy while retaining the existing `useAuth()` login flow, role-based redirects, validation, error handling, loading state, password visibility control, and all three demo-account quick-fill actions.
- `app/login/login.module.css` — added responsive, page-scoped styling for the navy/blue split-screen design. Other pages' styles are not changed.

## Preserved behavior
- Super Admin redirects to `/admin`.
- HR Manager redirects to `/hr`.
- Employee redirects to `/employee`.
- Existing demo account email/password values and fill actions are retained.
- Existing global Accessibility Toolbar remains provided by the root layout.
- Back to Homepage links still navigate to `/`.

## Run locally
1. Keep your existing local `.env.local` file in the project root. It is intentionally not included in this ZIP because local environment files can contain private configuration.
2. Run `npm install` if dependencies are not installed.
3. Run `npm run dev`.
4. Open `http://localhost:3000/login`.

Only the login route and its new CSS module were changed for this redesign.
