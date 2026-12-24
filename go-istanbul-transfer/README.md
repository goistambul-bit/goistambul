# Go Istanbul Transfer

A standalone, isolated Cloudflare Worker application for private airport-transfer requests.

## Included
- Responsive five-language customer interface (EN/TR/RU/AR/ES).
- One-way and return journey requests.
- Customer contact details, route, date/time, flight number, passenger and luggage counts.
- Economy, Business and VIP Minivan vehicle-category selection.
- Server-side validation, per-IP request throttling and unique request references.
- Private KV storage with one-year retention.
- Password-protected admin panel at `/admin` to review and update request status.
- Health endpoint at `/api/health`.

## Preview deployment
The preview is hosted on its own `workers.dev` hostname. It is not attached to `goistambul.com`, does not share production KV namespaces, and does not modify existing Workers, Pages, routes, DNS or secrets.

## Required Cloudflare configuration
- KV binding: `TRANSFERS` (dedicated namespace for this app only).
- Secret binding: `ADMIN_PASSWORD` (never commit this value to Git).
- `workers_dev = true`; no custom domain or production route.

## Important operational limits
- A submitted request is a request, not a confirmed booking.
- The team must manually verify fleet availability and quote the final price.
- No payment gateway, email/SMS/WhatsApp notifications, maps autocomplete, live flight tracking or driver dispatch is connected yet.
- No vehicle price or capacity is represented as a guaranteed offer.
- Do not attach this Worker to the live domain until the separate preview is accepted and operational credentials/integrations are configured.

## Local check
`node --check worker.js` (requires Node.js). The worker is designed for the Cloudflare Workers runtime.
