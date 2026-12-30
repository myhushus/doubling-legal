# Doubling Legal Site

Static legal pages for 두 배로 / Doubling by Meroviq.

Target domain: https://doubling.meroviq.com

Primary URLs:
- Terms: https://doubling.meroviq.com/terms
- Privacy: https://doubling.meroviq.com/privacy
- Licenses: https://doubling.meroviq.com/licenses

Current document version: 1.0
Effective date: October 14, 2026

Privacy and Terms use versioned language paths under their existing URLs.
The browser selects English, Korean, Turkish, Vietnamese, or Malay, with
English as the fallback. The app passes `?lang=tr`, `?lang=vi`, or `?lang=ms`
for the corresponding app language. Malay uses `/privacy/ms/v1.0/` and
`/terms/ms/v1.0/`. The shared license page has sections at `/licenses/#tr`,
`/licenses/#vi`, and `/licenses/#ms`.

The policies describe manual treadmill use and the retirement of Apple Health
and Health Connect integration. Earlier records or backups may still hold
legacy data. The license summary lists the current primary dependencies.

## Deployment pattern
This bundle mirrors the existing Meroviq app legal sites: publish `public/` with GitHub Pages and set the custom domain to `doubling.meroviq.com`.

Repository: `myhushus/doubling-legal`.

Contact: doubling@meroviq.com
