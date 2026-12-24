# Go Istanbul Transfer — UI Prototype

This folder contains the first isolated customer-facing UI prototype for the airport transfer project.

## Preview locally
Open `index.html` in a modern browser. No build step or package installation is required.

## Included
- Responsive desktop and mobile layout
- Five locale options matching the current reservation Worker: English, Turkish, Russian, Arabic and Spanish
- One-way / round-trip form interaction
- Istanbul Airport (IST) and Sabiha Gökçen Airport (SAW) as pickup options
- Passenger, luggage, date, time and optional flight-number fields
- Economy, Business and VIP Minivan concept cards
- Accessible labels, status feedback and reduced-motion handling

## Important limitations
- This is a front-end design prototype only.
- It does not create or transmit a booking.
- It does not calculate prices or confirm vehicle availability.
- Payment, maps/autocomplete, flight tracking, email/SMS/WhatsApp, authentication and admin tools are not connected.
- Vehicle capacity examples are indicative and must be validated against the actual fleet.
- Do not deploy this folder to the production domain or connect it to production booking data.

## Next development phase
Review the design and content, then define isolated backend endpoints, validated fleet/pricing data, test-only storage, payment sandbox and operational workflows before implementing a real booking flow.
