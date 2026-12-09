CONNECT for Organizations - clickable prototype
================================================

HOW TO OPEN
- Open index.html (the access-code screen from the existing repo; not included in this zip).
- Navigation between pages works via the sidebar, header menu and in-page links.

PAGES
CFO: Overview, Users, Administrators, Access Methods, Platforms-Services,
     Scholar-Gateway, Subscriptions, Usage & Reports, Organization-Settings,
     Activity, Emails, My Organizations
Account & auth: Login, Password Field, Password enter, Sign Up, Verify Code,
     Complete Account, Registration Confirmation, Social Login, Auth Shell,
     Profile Dashboard
Other: Canvas

IMPORTANT
- Must be served over http(s). Double-clicking the files from your desktop will
  NOT work (browsers block local file loading for security).
- An internet connection is required the first time a page loads (React is
  fetched from a CDN). Fonts, design system and images are local.
- Prototype with sample data. No real login, no backend.
- Access code: every page loads ./gate.js (kept from the previous repo, together with index.html; neither is included in this zip).
- See DEPLOY.md for GitHub Pages setup.
