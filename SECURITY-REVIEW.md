# Security review

Review date: 2026-12-21

This report records confirmed findings from read-only reviews of the project and contact form.

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟠 HIGH | `src/app/api/data/Gallery/route.ts` | 35–139 | Gallery mutation endpoints do not enforce authentication or authorization. | 10/10 |
| 2 | 🟡 MEDIUM | `src/lib/prisma.ts` | 25–31 | TLS certificate verification is disabled for remote PostgreSQL connections. | 9/10 |
| 3 | ⚪ LOW | `src/app/api/data/Inbound_Message/POST/route.ts` | — | Public contact-form submission has insufficient server-side validation and no rate limiting, allowing spam submissions. | 8/10 |

## 1. Unauthenticated gallery mutations

**Severity:** High
**Affected code:** `src/app/api/data/Gallery/route.ts`, `POST`, `PATCH`, and `DELETE` handlers (lines 35–139).

The mutation handlers write to the gallery through Prisma without checking the caller's session or role. The middleware protects `/Admin-page/:path*`, but that does not protect the separate `/api/data/Gallery` endpoint.

An unauthenticated remote caller may create or modify gallery entries and delete existing ones. The handlers also do not fully validate fields such as title, category, price, year, image URL, and status before writing them.

**Recommended remediation:** Require an authenticated administrator in every mutation handler (for example, verify the server-side session and `ADMIN` role), returning `401` or `403` when access is denied. Validate all request fields on the server and validate IDs as positive integers. Keep `GET` public only if public catalog access is intended.

## 2. Remote database TLS verification disabled

**Severity:** Medium
**Affected code:** `src/lib/prisma.ts` (lines 25–31).

The connection pool disables TLS for recognized local database hosts, but remote connections use `rejectUnauthorized: false`. This accepts certificates without verifying their trust chain or identity.

If database traffic is intercepted or redirected, the application may connect to an untrusted server and expose credentials or data.

**Recommended remediation:** Enable certificate verification for remote connections with `rejectUnauthorized: true`. Configure a trusted CA certificate if the database provider requires a custom CA. Keep TLS disabled only for local development connections.

## 3. Contact form spam and input validation

**Severity:** Low
**Affected code:** `src/app/api/data/Inbound_Message/POST/route.ts`.

The contact-form endpoint is public and does not sufficiently validate submitted fields or limit request frequency. This allows automated submissions to create spam and increase database usage. The fields are written through Prisma's structured API, so the review did not find SQL injection in this request path. It also did not find reflected or stored XSS, or logging of the submitted form values.

**Recommended remediation:** Validate and limit the length of each field on the server, validate the email format, and add rate limiting or another spam control. Avoid logging submitted personal data.
