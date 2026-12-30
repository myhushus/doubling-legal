# Doubling Legal Site

Static legal pages for 두 배로 / Doubling by Meroviq.

Target domain: https://doubling.meroviq.com

Primary URLs:
- Terms: https://doubling.meroviq.com/terms
- Privacy: https://doubling.meroviq.com/privacy
- Licenses: https://doubling.meroviq.com/licenses

Current document version: 1.0
Effective date: October 14, 2026

Privacy and Terms use versioned `/en/v1.0/`, `/ko/v1.0/`, and
`/tr/v1.0/` paths under their existing URLs. The browser language selects
English, Korean or Turkish for Privacy and Terms, with English as the fallback.
The app can pass
`?lang=tr` on the existing public URLs for its Turkish setting. The Turkish
section of the shared license page is also directly reachable at `/licenses/#tr`.

The policies describe manual treadmill use and the retirement of Apple Health
and Health Connect integration. Earlier records or backups may still hold
legacy data. The license summary lists the current primary dependencies.

## Deployment pattern
This bundle mirrors the existing Meroviq app legal sites: publish `public/` with GitHub Pages and set the custom domain to `doubling.meroviq.com`.

Repository: `myhushus/doubling-legal`.

Contact: doubling@meroviq.com
