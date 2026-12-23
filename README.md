# Go Istambul — Cloudflare kaynak arşivi

Bu dal, Go Istambul alan adında hâlihazırda dağıtılmış altı Cloudflare Worker'ın kaynak kodlarını `cloudflare-workers/` altında saklar. Bu kaynaklar Cloudflare API'sinden alınmıştır; ZIP içindeki örnek Pages dosyaları canlı sitenin eksiksiz kaynağı olarak kabul edilmemiştir.

## Dizinler
- `cloudflare-workers/goistambul-book/worker.js` — ana sayfa proxy'si ve rezervasyon CTA'ları.
- `cloudflare-workers/goistambul-rezervasyon/worker.js` — rezervasyon formu, API ve yönetim paneli.
- `cloudflare-workers/goistambul-tours/worker.js` — tur sayfaları.
- `cloudflare-workers/goistambul-blog/worker.js` — blog.
- `cloudflare-workers/goistambul-seo/worker.js` — SEO sayfaları ve sitemap.
- `cloudflare-workers/goistambul-logo/worker.js` — logo sunumu.

## Güvenlik
- Cloudflare secret değerleri bu depoya dahil edilmez.
- Rezervasyon Worker'ındaki `ADMIN_PASS` ve `RESEND_API_KEY` secret olarak Cloudflare'da tanımlıdır.
- KV rezervasyon verileri mevcut Cloudflare namespace'inde tutulur.
- Canlı Worker'lar bu depodan otomatik deploy edilmez; değişiklikler önce test edilmelidir.

## Son değişiklik
Ana sayfa Worker'ında WhatsApp CTA metni **BOOK NOW** olarak güncellendi. Bağlantı doğrudan `/rezervasyon` adresine gider.
