# Brownie Points UI refresh

## Changes made
- Reworked the employee My BP Wallet page into a banking-style account overview.
- Added a prominent available balance panel, employee/account details, spendable/loyalty/lifetime summaries, and a recent transaction table.
- The wallet reads the existing `GET /employees/me` endpoint and uses its `wallet` and `recentActivity` fields. No sample balances are hard-coded.
- Simplified the shared dashboard palette and surfaces to a restrained corporate green, white, and slate theme; removed the orange gradient treatment from common dashboard elements.
- Existing admin, HR, employee, authentication, and API routes were retained.

## Backend endpoints used by the wallet
- `GET /api/v1/employees/me` — employee profile, wallet balances, and recent activity.
- `GET /api/v1/employees/me/activity` — full employee activity history (already linked from the wallet page).

## Run locally
1. Configure `.env.local` with `NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000` and sign in with an employee account.

## Validation note
A production build was not run in this environment because dependency installation did not complete before the execution timeout. Run `npm install` and `npm run build` locally before merging.
