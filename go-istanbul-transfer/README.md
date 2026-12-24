# Go Istanbul Transfer

Standalone, isolated Cloudflare Worker application for private airport-transfer requests.

## Live preview
- Customer page: https://go-istanbul-transfer.goistambul.workers.dev/
- Admin panel: https://go-istanbul-transfer.goistambul.workers.dev/admin
- Health check: https://go-istanbul-transfer.goistambul.workers.dev/api/health

## Included
- Responsive customer interface in English, Turkish, Russian, Arabic and Spanish.
- One-way and return journeys; IST, SAW or hotel/address pickup; destination, date/time and optional flight number.
- Customer name, phone/WhatsApp and optional email.
- Economy, Business and VIP Minivan category selection with server-enforced passenger and luggage limits.
- Server-side validation, per-IP request throttling, unique request references and isolated KV storage (one-year retention).
- Password-protected admin panel for reviewing requests and setting Pending / Confirmed / Cancelled status.
- Security headers, same-origin check for admin updates, and health endpoint.

## Cloudflare isolation
- Worker: `go-istanbul-transfer`
- workers.dev only; no custom domain or production route.
- Dedicated KV namespace: `GO_ISTANBUL_TRANSFER_PREVIEW`
- No access to the live `BOOKINGS` or `goistambul_reservations` namespaces.
- Existing Pages project, production Workers, DNS, routes, secrets and live domain are unchanged.

## Admin access
The preview admin uses HTTP Basic authentication. The password is delivered separately in the setup message; the verifier is held in Cloudflare Worker bindings and the plaintext password is not committed to GitHub. Use any username and the supplied password.

## Operational limits
- A form submission creates a **pending request**, not a confirmed reservation.
- Staff must manually confirm the actual vehicle, fleet availability and final price.
- No payment gateway, email/SMS/WhatsApp notifications, maps autocomplete, flight tracking or driver dispatch is connected.
- Vehicle capacities shown are design categories and enforced as conservative request limits; final vehicle assignment remains manual.
- Do not attach this Worker to the live domain until the preview is accepted and all operational integrations are configured.

## Local checks
- `node --check go-istanbul-transfer/worker.js`
- `node go-istanbul-transfer/tests/smoke.mjs`
