# GoIstambul Cloudflare Worker Backup

Read-only source export from Cloudflare on 2026-12-26.
This backup contains the two independent production Workers:
- goistambul-premium-airport-transfer
- goistambul-rezervasyon

No Worker was modified or redeployed during this export.
The multipart source responses are preserved as cloudflare-content-v2.multipart.txt, alongside extracted file parts where available.

IMPORTANT: Cloudflare secret values are not included. Recreate secrets separately in the target environment. Keep these Workers separate; the reservation Worker calls the transfer Worker through a service binding.
