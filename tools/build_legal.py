"""Builds privacy.html from tools/privacy_source.html.

The policy text is copied exactly from
https://pandezlabsltd.blogspot.com/2026/03/privacy-policy.html into tools/privacy_source.html.
Edit that file (not this script) to change the wording, then run from the site root:

    python3 tools/build_legal.py
"""
import html
import re

STUDIO = "OBanaf Apps Studio"
EMAIL = "info@pandezlabsltd.site"
PLAY_DEV = "https://play.google.com/store/apps/dev?id=5410437552612865577"

SOURCE = open("tools/privacy_source.html", encoding="utf-8").read()
TITLE = html.unescape(re.search(r"<h1>(.*?)</h1>", SOURCE).group(1))
REVISED = re.search(r"<p><strong>Last Revised:</strong>.*?</p>", SOURCE).group(0)
_parts = re.split(r"<h2>(.*?)</h2>", SOURCE)
INTRO = re.sub(r"<h1>.*?</h1>", "", _parts[0]).replace(REVISED, "")
SECTIONS = [
    (re.sub(r"[^a-z0-9]+", "-", html.unescape(h).lower()).strip("-"), html.unescape(h), c)
    for h, c in zip(_parts[1::2], _parts[2::2])
]

toc = "".join(f'<a href="#{sid}">{html.escape(h)}</a>' for sid, h, _ in SECTIONS)
body = "".join(f'<section id="{sid}"><h2>{html.escape(h)}</h2>{c.strip()}</section>' for sid, h, c in SECTIONS)

PAGE = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{TITLE} — {STUDIO}</title>
  <meta name="description" content="{TITLE} — {STUDIO}">
  <meta name="theme-color" content="#07080d">
  <link rel="icon" type="image/webp" href="assets/img/logo.webp">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css?v=20261211">
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <div class="grain" aria-hidden="true"></div>
  <header class="nav scrolled" id="nav">
    <a href="./" class="brand" aria-label="{STUDIO} home">
      <img src="assets/img/logo.webp" alt="" width="36" height="36">
      <span>OBanaf<em>Apps Studio</em></span>
    </a>
    <nav class="nav-links" aria-label="Primary">
      <a href="./#apps">Apps</a>
      <a href="privacy.html" class="active">Privacy</a>
    </nav>
    <a class="btn btn-sm btn-light" href="{PLAY_DEV}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M3.6 1.8 13.8 12 3.6 22.2a1.6 1.6 0 0 1-.6-1.3V3.1c0-.5.2-1 .6-1.3Zm11.3 11.3 2.6 2.6-11.9 6.8 9.3-9.4Zm3.9-3.9 3.2 1.8c.9.5.9 1.6 0 2.1l-3.2 1.8-2.8-2.9 2.8-2.8ZM5.6 1.5l11.9 6.8-2.6 2.6-9.3-9.4Z"/></svg>
      <span>Google Play</span>
    </a>
    <button class="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
  </header>

  <main id="content">
    <section class="legal-hero">
      <div class="orb orb-a" aria-hidden="true"></div>
      <div class="wrap">
        <h1>{TITLE}</h1>
        <div class="legal-revised">{REVISED}</div>
      </div>
    </section>
    <div class="wrap legal">
      <nav class="toc" aria-label="On this page"><p>On this page</p>{toc}</nav>
      <article class="prose">{INTRO}{body}</article>
    </div>
  </main>

  <footer class="footer">
    <div class="wrap footer-inner">
      <div class="brand"><img src="assets/img/logo.webp" alt="" width="32" height="32" loading="lazy"><span>OBanaf<em>Apps Studio</em></span></div>
      <nav aria-label="Footer">
        <a href="./#apps">Apps</a><a href="privacy.html">Privacy</a><a href="mailto:{EMAIL}">Contact</a>
      </nav>
      <p class="copy">© <span id="year">2026</span> {STUDIO}. Google Play and the Google Play logo are trademarks of Google LLC.</p>
    </div>
  </footer>
  <script src="assets/js/legal.js" defer></script>
</body>
</html>
"""

with open("privacy.html", "w", encoding="utf-8") as f:
    f.write(PAGE)
print("wrote privacy.html")
