# Auth (Frontend)

Authentication on the Next.js Pages Router app uses JWT stored in **localStorage** via `src/auth/storage.ts`. There is no refresh-token flow; expired sessions require login again.

Backend auth details: `BE-nestJs/docs/auth.md`.

## Login flow

**Route:** `/login` → `pages/login.tsx` → `LoginPageContent` + `LoginForm`

1. User submits username (username or verified email) and password.
2. `useAuth().login()` calls `POST /auth/login` with `{ username, password }`.
3. Response: `{ user, token: { accessToken, expiresIn } }` (unwrapped by `apiPost`).
4. `AuthProvider` stores token + user, redirects to `/` via `getDefaultLandingPath()`.

## Browser storage

| Key | Content |
|-----|---------|
| `triage.auth.accessToken` | JWT |
| `triage.auth.accessTokenExpiresAt` | Expiry timestamp (ms) |
| `triage.auth.user` | JSON `AuthMeResponse` |

## Auth context

`src/auth/context.tsx` — `AuthProvider` + `useAuth()`:

| Field / method | Purpose |
|----------------|---------|
| `isBootstrapping` | Initial session restore |
| `isAuthenticated` | Has valid token |
| `accessToken` | Bearer token for API calls |
| `user` | Current profile |
| `role` | `nurse` \| `doctor` \| `admin` |
| `login(body)` | Login and store session |
| `logout()` | Clear storage |

## Route protection

`AuthGate` in `src/components/layout/AuthGate.tsx` (wired from `pages/_app.tsx`):

- **Protected:** `/` — unauthenticated users → `/login`
- **Public:** `/login`, `/404`, `/api/*`
- Authenticated user on `/login` → redirect home

## Layout

| Component | Path | Role |
|-----------|------|------|
| `AppShell` | `src/components/layout/AppShell.tsx` | Header + main + footer |
| `AppHeader` | `src/components/layout/AppHeader.tsx` | Brand bar + user menu |
| `UserAccountMenu` | `src/components/layout/UserAccountMenu.tsx` | Dropdown logout |
| `AppFooter` | `src/components/layout/AppFooter.tsx` | Brand footer |
| `AuthGate` | `src/components/layout/AuthGate.tsx` | Session guard |

Branding tokens: `src/constants/branding.ts`.

## Environment

```env
NEXT_PUBLIC_API_URL=http://localhost:8081
```

## Module map

| Path | Responsibility |
|------|----------------|
| `src/auth/api.ts` | Login API |
| `src/auth/admin-api.ts` | Admin RBAC APIs |
| `src/auth/types.ts` | Auth DTO types |
| `src/utils/api.ts` | `apiGet`, `apiPost`, `apiPatch`, `apiDelete` |

See [admin-users.md](./admin-users.md) for user CRUD UI.
