# Paperclip Secrets & Configuration

## Environment Variables

### Authentication

| Variable | Purpose | Default | Required |
|---|---|---|---|
| `BETTER_AUTH_SECRET` | Better Auth JWT/signing secret | None | Yes |
| `PAPERCLIP_AGENT_JWT_SECRET` | JWT secret fallback (legacy) | None | No |

`BETTER_AUTH_SECRET` is used directly. If unset, falls back to `PAPERCLIP_AGENT_JWT_SECRET`.
For local development: `BETTER_AUTH_SECRET=paperclip-dev-secret` in `.env`.

### Database

| Variable | Purpose | Default | Required |
|---|---|---|---|
| `PAPERCLIP_DB_PASSWORD` | Password for embedded PostgreSQL | `paperclip` | No |

Used in `server/src/index.ts` for embedded Postgres initialization.
If `DATABASE_URL` is set, the embedded Postgres is used but this password controls
the local cluster user.

### Health / Monitoring

| Variable | Purpose | Default | Required |
|---|---|---|---|
| `PAPERCLIP_DEV_SERVER_STATUS_TOKEN` | Bearer token for `/api/health` extra details endpoint | None | No |

Used in `server/src/routes/health.ts` for dev server status token.
Uses `timingSafeEqual` for constant-time comparison.

### Cloud Tenant Auth

| Variable | Purpose | Default | Required |
|---|---|---|---|
| `PAPERCLIP_CLOUD_TENANT_SERVER_TOKEN` | Cloud tenant server token | None | No |

Used in `server/src/middleware/auth.ts` for cloud tenant authentication.
Uses `constantTimeStringEqual` (via `timingSafeEqual`) for comparison.

---

## Secret Storage Locations

| Secret | Where Stored | Hash Algorithm |
|---|---|---|
| Agent API Keys | `agent_api_keys.key_hash` column | SHA-256 (via `createHash`) |
| Agent JWTs | Memory (JWT) | HMAC (Better Auth) |
| Board API Keys | `board_api_keys` table | SHA-256 (same `hashToken`) |

Token comparison uses `timingSafeEqual` in `health.ts` and `auth.ts`.

---

## Migration Notes

- `PAPERCLIP_DB_PASSWORD` replaced hardcoded `"paperclip"` in `server/src/index.ts:415` (2026-06-08)
- Default remains `"paperclip"` for local dev compatibility
- Set via env before starting dev server: `PAPERCLIP_DB_PASSWORD=your_password pnpm dev`
