# BOOK NOW CTA update

The intended homepage CTA change is:

- Visible label: **BOOK NOW**
- Destination: `/rezervasyon`
- WhatsApp is not used as the primary booking action.

In `worker.js`, update the remaining WhatsApp button rewrite so the generated anchor always has `href="/rezervasyon"` and label `BOOK NOW`.

Also replace:
```js
html = html.split("Book on WhatsApp").join("Book");
```
with:
```js
html = html.split("Book on WhatsApp").join("BOOK NOW");
```

Do not deploy until this change is applied to the complete original Worker source and tested against the live Pages response.
