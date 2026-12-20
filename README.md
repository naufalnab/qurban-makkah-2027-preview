# Qurban Makkah 2027 — Public Customer Preview

This public repository contains **only a static customer-review prototype** sourced from the P16-R6 preview files of `naufalnab/qurban-2027`, commit `6d75a0a33e4b3b53c563959e4845e28e852f225b`.

**Review site (after GitHub Pages activation):** https://naufalnab.github.io/qurban-makkah-2027-preview/

## Scope and safety

- Qurbani / Aqiqah / Dam Umrah preview, goat quantity (+/−), participant details, wakalah acknowledgement, summary, synthetic history/tracking/evidence/certificate preview.
- **Qurbani display price:** RM430 per goat. Other service prices are not confirmed. Display-only, **not a binding checkout quote**.
- No backend, database, order persistence, payment processing, OnPay integration, participant-data upload, or live certificates.
- Payment and checkout are disabled. Please do not enter actual customer identity information in a demo.
- No production commerce application or original main branch is changed by this preview.

## Local run

Serve the repository root with a static HTTP server (for example `python -m http.server 8000`) and open http://localhost:8000/.

## Source and asset note

P16-R6 source: https://github.com/naufalnab/qurban-2027/commit/6d75a0a33e4b3b53c563959e4845e28e852f225b. The existing project logo is reproduced for owner review; independent publication rights for the logo were not verified by this technical release. Original Canva artwork/font/evidence assets remain pending owner confirmation.

## Publishing

GitHub Pages should publish **from `main` branch, folder `/(root)`**. Enable GitHub Pages under Settings → Pages to activate the URL above, independently of Vercel.
