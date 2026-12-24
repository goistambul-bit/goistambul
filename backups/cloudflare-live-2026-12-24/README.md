# Cloudflare live snapshot — 2026-12-24

This directory contains source snapshots downloaded directly from the live Cloudflare Workers on 2026-12-24.

- `goistambul-book/worker.js`: public website edge Worker
- `goistambul-rezervasyon/worker.js`: reservation form and booking API Worker
- `goistambul-mailer/index.js`: transactional mail Worker

These files are a recovery/reference snapshot only. They do not contain secrets or runtime data stored in KV. Worker bindings and secrets remain configured in Cloudflare. **Do not deploy from this backup branch automatically**; the live Cloudflare Worker versions remain the production source of truth.

Snapshot branch: `cloudflare-live-snapshot-2026-12-24`
