# ATZ:LOG
Independent ATEEZ fan archive. Production: https://atz-log.vercel.app/

Schedule source: K-Pop Calendar (CC BY 4.0), filtered to ATEEZ and excluding fansigns/video calls. The upstream schema and live response still require verification. The initial JSON snapshot contains six previously collected tour entries. API failures retain the previous snapshot. Albums use iTunes; media uses YouTube Data API with optional YOUTUBE_API_KEY configured separately in GitHub and Vercel. No credentials belong in this public repository.

GitHub Actions refreshes every six hours and commits changed snapshots. Connect this repository to the existing atz-log Vercel project for deployment on push. Manual refresh: Actions > Refresh archive data > Run workflow.
