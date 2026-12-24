# Go Istanbul Transfer

Standalone customer-facing airport-transfer request application. Administration is integrated into the existing Go Istanbul admin panel; this project does not provide a second admin panel.

## Customer preview
https://go-istanbul-transfer.goistambul.workers.dev/

## Existing Go Istanbul admin
https://goistambul.com/admin?tab=transfers

Open the existing admin panel and choose **Havalimanı Transferleri**. It uses the same existing admin authentication. Staff can review requests, contact customers through WhatsApp, set pending/confirmed/cancelled status, record a quote and internal note, filter requests, and export CSV.

## Included
- Responsive customer interface in English, Turkish, Russian, Arabic and Spanish.
- One-way and return journey requests; IST, SAW or hotel/address pickup; destination, date/time and optional flight number.
- Customer name, phone/WhatsApp and optional email.
- Economy, Business and VIP Minivan category selection with server-side passenger and luggage limits.
- Server-side validation, per-IP request throttling, unique references and isolated KV storage (one-year retention).
- Existing admin panel integration through the shared, dedicated transfer KV namespace.

## Isolation
- Customer Worker: `go-istanbul-transfer`, on its own `workers.dev` hostname.
- Existing admin Worker: `goistambul-rezervasyon`, with an additive `TRANSFERS` KV binding.
- Transfer requests are stored in dedicated `GO_ISTANBUL_TRANSFER_PREVIEW` KV.
- Existing `RESERVATIONS` KV data and current tour reservations remain separate.
- No separate transfer admin account, password or admin page.
- The new customer Worker is not yet attached to the live `/transfers` route.

## Operational limits
- A submitted form creates a pending request, not a confirmed reservation.
- Staff must manually confirm actual vehicle availability and final price.
- No payment gateway, automatic email/SMS/WhatsApp notification, live fleet availability, maps autocomplete, flight tracking or driver dispatch is connected.
