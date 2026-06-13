# RBAC Permission Sheet (deprecated)

This project no longer uses a full RBAC permission matrix. Authorization is role-based only via `StaffRole` in `BE-nestJs/src/constants/staff-role.ts`.

## Staff roles

| Role | Value | Typical access |
|------|-------|----------------|
| Nurse | `nurse` | Basic authenticated features |
| Doctor | `doctor` | Clinical features (rank includes nurse-level endpoints) |
| Admin | `admin` | User management, admin APIs |

## How to protect an endpoint

```typescript
import { StaffRole } from '../../constants';
import { Auth } from '../../decorators';

@Auth([StaffRole.ADMIN])
async adminOnly() {}

@Auth([StaffRole.DOCTOR]) // doctor and admin (rank hierarchy)
async doctorFeature() {}
```

See [auth.md](./auth.md) for guard details.

## Admin user APIs

| Endpoint | Required role |
|----------|---------------|
| `GET /admin/users` | `admin` |
| `POST /admin/users` | `admin` |
| `PATCH /admin/users/:id` | `admin` |
| `DELETE /admin/users/:id` | `admin` |

Default bootstrap account: username `admin` (see migration seed).
