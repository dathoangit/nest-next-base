# Admin user management (Frontend)

Admin-only UI at `/admin/users` for CRUD users and role assignment. Open from the header account menu (**Quản lý người dùng**) when `useAuth().role === 'admin'`.

Authorization on the backend uses `StaffRole` (`nurse`, `doctor`, `admin`) via `@Auth([StaffRole.ADMIN])` — no separate permission matrix.

## UI location

| Piece | Path |
|-------|------|
| Admin page | `pages/admin/users.tsx` |
| User admin panel | `src/components/admin/users/UserManagementPanel.tsx` |
| Create / edit modal | `src/components/admin/users/UserFormModal.tsx` |
| API client | `src/auth/admin-api.ts` |
| Types | `src/types/admin.ts` |

## Features

| Action | UI | Backend |
|--------|-----|---------|
| List users | Table (desktop) / cards (mobile) | `GET /admin/users` |
| Create user | **Thêm user** → modal | `POST /admin/users` |
| Update user | **Sửa** → modal | `PATCH /admin/users/:id` |
| Deactivate | **Vô hiệu hóa** (confirm) | `DELETE /admin/users/:id` |

**Delete** is implemented as soft deactivate (`isActive = false`). You cannot deactivate your own account.

## Create / edit form fields

| Field | Create | Edit |
|-------|--------|------|
| Username | Required | Optional update |
| Email | Optional | Optional |
| Password | Required (min 8) | Optional (blank = unchanged) |
| Role | `admin` / `doctor` / `nurse` | Optional |
| Active | Checkbox | Checkbox |

## API usage example

```typescript
import { fetchAdminUsers, createAdminUser } from 'src/auth/admin-api';
import { useAuth } from 'src/auth/context';

const { accessToken } = useAuth();
const users = await fetchAdminUsers(accessToken!);
await createAdminUser(accessToken!, {
  username: 'nurse1',
  password: 'password123',
  role: 'nurse',
});
```

All admin calls send `Authorization: Bearer <accessToken>`. Backend requires `@Auth([StaffRole.ADMIN])`.

## Mobile layout

- User list renders as stacked cards below `md` breakpoint.
- Modals are bottom-aligned on small screens, centered on `sm+`.
- Action buttons wrap within each card.

## Error handling

API errors use `ApiError` from `src/utils/api.ts`. Modals show server validation messages when available.
