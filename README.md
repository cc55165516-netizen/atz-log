# ATZ:LOG
Independent ATEEZ fan archive. Production: https://atz-log.vercel.app/

Schedule source: K-Pop Calendar (CC BY 4.0), filtered to ATEEZ and excluding fansigns/video calls. The upstream schema and live response still require verification. The initial JSON snapshot contains six previously collected tour entries. API failures retain the previous snapshot. Albums use iTunes. Media links directly to official channels; no YouTube API or key is required. No credentials belong in this public repository.

GitHub Actions refreshes every six hours and commits changed snapshots. Connect this repository to the existing atz-log Vercel project for deployment on push. Manual refresh: Actions > Refresh archive data > Run workflow.

Discography: artist search resolves ATEEZ artist ID, album Lookup queries TW/US/JP, deduplicates collection IDs, and supports on-demand track lookup and song search via /api/tracks. Release charts count returned album versions, not a complete official discography. Apple storefront availability and live responses require validation.

Calendar supports date-range rendering, month/list modes, filters and date-only ICS export (inclusive multi-day range). LIVE uses Leaflet/OpenStreetMap with known city-center coordinates; unmapped cities remain in the list. ANALYTICS filters by year/type and exports CSV, counting event records rather than individual performances.

V3.1: editorial typography homepage, data status summary, eight member cards with birth dates, and a persistent four-language selector for navigation and common controls. Event/album source text, some explanatory copy and dynamic status strings are not translated. Member portraits are typography placeholders until licensed images are available.
