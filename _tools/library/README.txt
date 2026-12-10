Library page builder (made 10 Dec 2026).
videos.json = PUBLIC videos only (private/scheduled removed via YouTube oEmbed check; ne=1 means embedding is off, so the card opens YouTube).
Source titles: ~/osh-studio/tools/youtube/jobs/channel_titles_<ch>.json; categories from classify.py.
Refresh: rebuild videos.json, then
  WoW : python3 _tools/library/build_wow.py . _tools/library/videos.json _tools/library/games.json
  QUAD: python3 _tools/library/build_quad.py . _tools/library/videos.json
