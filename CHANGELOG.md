# Changelog

All notable changes to Throughline are documented here.

## [Unreleased]

### Fixed

- Scheduled (cron) scrapes no longer ingest zero articles. The daily run used a
  strict "published on today's calendar date" filter, so a 6:00 AM Alaska-time
  scrape dropped the previous day's articles and only the manual "Run scrape"
  button pulled anything. Scheduled runs now use a rolling recency window
  (`SCRAPE_RECENT_HOURS`, default 48h) instead.

## [1.1.0] — 2026-06-27

### Changed

- Rebranded from **Intel** to **Throughline** across app, API, and documentation
- Logo monogram updated to **TL**; webhook header renamed to `X-Throughline-Signature`
- API key injection uses `window.__THROUGHLINE_API_KEY__`
- Frontend package renamed to `throughline-dashboard`

## [1.0.0] — 2026-06-27

### Added

- Contact name editing from the person detail modal (typo fixes)
- `name_manually_edited` flag to protect user corrections during re-scrape
- `PATCH /api/v1/people/{id}` rename endpoint
- Review queue with bulk confirm/reject
- Name re-extraction job (`POST /api/v1/reprocess/names`)
- Canonical contacts + person_mentions data model
- React CRM dashboard with Today's names, All people, Articles tabs
- Railway deployment guide (`RAILWAY.md`)
- Architecture documentation (`docs/ARCHITECTURE.md`)
- CI workflow (Python compile + frontend build/lint)
- MIT license, CONTRIBUTING, and SECURITY docs

### Changed

- README rewritten with full API reference and architecture overview
- Frontend package renamed to `throughline-dashboard`
