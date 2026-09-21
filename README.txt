CONNECT for Organizations — clickable prototype
================================================

HOW TO SHARE
1. Upload the ENTIRE contents of this folder (keep the structure) to any static
   web host: Netlify Drop, GitHub Pages, S3, an internal web server, SharePoint.
2. Send people the link to index.html — it opens the Overview page.
3. Navigation between pages works via the sidebar, header menu and in-page links.

GITHUB PAGES
- Upload the CONTENTS of this folder to the repo root (index.html at top level).
- Settings > Pages > Deploy from a branch > main > / (root).
- The .nojekyll file in this folder is required — without it GitHub ignores the
  _ds/ design-system folder and the pages render unstyled.

IMPORTANT
- Must be served over http(s). Double-clicking the files from your desktop will
  NOT work (browsers block local file loading for security).
- An internet connection is required the first time a page loads (React is
  fetched from a CDN). Everything else — fonts, design system, images — is local.
- Pages included: Overview, Users, Access methods, Platforms & Services,
  Scholar Gateway, Organization Settings, Activity log, Emails, My organizations,
  plus Profile dashboard and Sign in.
- This is a prototype with sample data. No login, no real backend.
