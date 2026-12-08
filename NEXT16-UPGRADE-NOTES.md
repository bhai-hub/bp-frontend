# Next.js 16 upgrade notes

## Updated

- Next.js: 14.2.24 -> 16.5.1
- React / React DOM: 18.3.1 -> 19.3.1
- `@types/react` / `@types/react-dom`: upgraded to React 19 type definitions
- `eslint-config-next`: 14.2.24 -> 16.5.1
- ESLint: upgraded to 9.x and migrated the lint command from the removed `next lint` command to `eslint .`
- Added an ESLint flat config using the Next.js Core Web Vitals and TypeScript configurations
- Updated all three dynamic App Router page components to await the Promise-based `params` API required by Next.js 16
- Declared Node.js >= 20.9.0, the minimum supported by Next.js 16

## Install and verify

The package registry was not reachable in the environment used to prepare this archive, so dependencies could not be installed and a fresh npm lockfile could not be generated here. Run these commands in the project directory on a machine with npm registry access:

```bash
npm install
npm run lint
npm run build
```

Then test login, invitation acceptance, policy details, organization details, dashboard navigation, and the other existing application flows.

## Deployment note

The existing `next.config.js` still contains `output: 'export'`. This was deliberately preserved to avoid changing the project's deployment mode. The app has dynamic invitation and organization routes; verify that the existing deployment setup supports the generated static paths and its token/ID routing requirements. If those routes need arbitrary request-time tokens or IDs, the deployment must use a Next.js server rather than static export.
