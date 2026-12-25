# Go Istambul — Live Transfer Worker Export

This archive contains the currently deployed transfer-page Worker source, its Cloudflare R2 configuration, and the five vehicle images currently referenced by the live transfer page.

Live page:
https://goistambul.com/goistanbul-premium-airport-transfer

Worker:
goistambul-premium-airport-transfer

R2 bucket:
goistambul-vehicle-images

## Files
- worker.js — exported from the live Cloudflare Worker on 2026-12-25.
- wrangler.jsonc — deployment configuration with the existing R2 bucket binding.
- assets/vito.png — live Vito image (R2 object: `vito 3.png`).
- assets/sprinter.png — live Sprinter image (R2 object: `sıprıntır hd.png`).
- assets/minibus.png — live Minibüs image (R2 object: `sıprıntur 2.png`).
- assets/midibus.png — live Midibüs image (R2 object: `otobüs a.png`).
- assets/bus.png — live Büyük Otobüs image (R2 object: `otobüs.png`).

## Deployment notes
The R2 bucket already exists in the account. Keep the binding name `VEHICLES` and bucket name `goistambul-vehicle-images`.
The live Worker has account secrets that are not exported into source control. Before deploying this export to another environment, configure:
- `GEOAPIFY_KEY`
- `TRANSFER_ADMIN_PASS`
- `TRANSFER_UPLOAD_TOKEN`

The source has been adjusted to read the upload token from the `TRANSFER_UPLOAD_TOKEN` secret rather than embedding the old token value in this public export. Existing domain routes/custom-domain settings are managed separately in Cloudflare and are not modified by this ZIP.
