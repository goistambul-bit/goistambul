# GO ISTANBUL TRANSFER — PROJECT PLAN

Status: Planning / isolated development branch
Branch: feature/go-istanbul-transfer
Baseline: cloudflare-live-snapshot-2026-12-24

## Safety boundary
- This branch is separate from main and from the live snapshot.
- Do not deploy this branch to production or change goistambul.com routes.
- Do not edit existing production Workers, Pages settings, domains, DNS, KV namespaces, D1 databases, or secrets as part of initial setup.
- Production remains on the existing Cloudflare configuration.
- Before any integration, inspect the current live website's five-language routing and preserve its behavior.
- Any future preview must use isolated preview resources and must not read/write production booking data.

## Product
Brand: GO ISTANBUL
Service: GO ISTANBUL TRANSFER
Initial market: Istanbul, Türkiye
Languages: exactly the five languages already supported by goistambul.com. Verify language identifiers from the live code before implementation; do not assume or replace them.
Target integration path: /airport-transfer (localized consistently with current site routing).

## Scope

### Customer booking flow
1. Pickup and drop-off search with airport, hotel, landmark, and address suggestions.
2. IST and SAW airport options.
3. One-way and round-trip journeys.
4. Pickup date/time, return date/time, passenger count, luggage count, and flight number.
5. Vehicle selection with photos, passenger/luggage capacity, features, and final price.
6. Optional child seat and additional stop.
7. Customer contact details and booking notes.
8. Transparent price breakdown, terms, payment, confirmation, and booking reference.
9. Guest booking and booking lookup.

### Fleet and pricing
- Configurable categories: Economy, Comfort, Business, Premium, Luxury, VIP Minivan, Mercedes-Benz Vito, Mercedes-Benz Sprinter.
- Admin-managed vehicle records, image, actual capacity, features, availability and active status.
- Route/zone-based prices configurable by airport, destination, direction, vehicle class and options.
- Do not publish fabricated prices or claim live availability without an actual operational source.
- Show taxes, tolls, parking and other included/excluded charges clearly.

### Operations/admin
- Secure admin-only dashboard.
- Bookings, customers, fleet, drivers, route/pricing rules, add-ons, coupons, payments, refunds, messages, reports and multilingual content.
- Booking states: Pending, Confirmed, Assigned, Driver On The Way, Completed, Cancelled.
- Audit log for critical administrative actions.

### Integrations
- Maps/geocoding and route distance/ETA through a properly configured provider.
- Flight status provider, if a suitable API and credentials are available.
- Payment provider selected after business eligibility and country support are checked (e.g. iyzico or another approved provider).
- Email/SMS/WhatsApp only through configured providers and approved templates.
- Never expose API keys, credentials, personal booking data or secrets in source control.

### Five-language support
- Reuse the exact five languages and locale paths already used by goistambul.com.
- Translate every step, validation message, vehicle detail, price/checkout message, terms, confirmation, email and SEO metadata.
- Keep locale consistent through the entire booking flow.
- Verify current language identifiers and fallback behavior before coding.

### UX, SEO, quality
- Premium, original Go Istanbul visual design; mobile-first and accessible.
- Fast and responsive; avoid animations that harm performance.
- Localized SEO titles, descriptions, canonical/hreflang, sitemap and structured data where appropriate.
- Validate keyboard navigation, form errors, responsive layouts and performance.

## Phased delivery
1. Audit live site architecture, route ownership, locales, existing booking code and available integrations.
2. Create non-production design prototype and booking UX.
3. Build booking UI and input validation with clearly labeled demo data only.
4. Add isolated backend/data model and admin operations.
5. Integrate maps, flight status, notifications and payment after credentials and provider eligibility are confirmed.
6. Add all five verified locales and localized SEO.
7. Test end-to-end with isolated test resources and test payments.
8. Prepare a review PR; no production merge or deployment without explicit approval.

## Acceptance criteria
- Existing GoIstambul pages and all five current locales remain unchanged.
- Transfer booking works end-to-end in all five locales in a non-production environment.
- Prices are computed from admin-configured rules; no invented values.
- Payment success/failure/cancel flows are tested using provider test mode.
- Admin actions require authentication and are audited.
- No production booking data or secrets are used by previews.
- All affected routes, forms, translations and responsive layouts pass tests.
- Deployment and production routing changes remain out of scope until separately reviewed and approved.


## Admin integration update (2026-12-24)
- No separate transfer admin panel: removed from the customer Worker.
- Existing `goistambul-rezervasyon` admin at `/admin` now includes `Havalimanı Transferleri` tab.
- Existing admin authentication is reused; transfer data is read from the dedicated `GO_ISTANBUL_TRANSFER_PREVIEW` KV through the `TRANSFERS` binding.
- Staff can update status, record quoted price/currency and internal note, contact customers via WhatsApp, filter and export CSV.
- Existing tour reservations remain in the original `RESERVATIONS` KV namespace.
