# Go Istambul — Kaynak Kod Paketi

Bu depo, Go Istambul web sitesiyle ilişkili Cloudflare Worker kaynaklarını ve site dosyalarını içerir.

## Dizinler
- `site/`: Ana sayfa ve Pages Worker yapılandırmaları.
- `worker/`: Rezervasyon Worker'ı ve Wrangler yapılandırması.
- `export/`: Blog, ana sayfa proxy, logo, SEO ve tur Worker kaynakları.

## Güvenlik
- Yönetici parolaları, API anahtarları ve erişim tokenları depoya eklenmez.
- Gerekli gizli değerleri Cloudflare Worker Secrets üzerinden tanımlayın.
- SEO doğrulama anahtarı kaynak koddan çıkarıldı. Gerekiyorsa güvenli bir yapılandırma değeri olarak yeniden ayarlayın.
- Önceden paylaşılmış erişim bilgilerini iptal edip yenileyin.

## Rezervasyon Worker'ı
`worker/wrangler.toml` içindeki KV Namespace ID ve değişkenleri hedef Cloudflare hesabında doğrulayın. `ADMIN_PASS` ve `RESEND_API_KEY` değerlerini Wrangler secrets olarak ekleyin.

## Önemli
Bu paket, README'nin tarif ettiği tüm Cloudflare Pages kaynaklarını içermeyebilir. Canlı ortama dağıtımdan önce Worker rotaları, KV namespace bağlantıları, servis binding'leri ve ortam değişkenleri kontrol edilmelidir.
