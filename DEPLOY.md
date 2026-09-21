# CFO prototype — deploy notes

Static clickable prototype, built for GitHub Pages.

## Access code
The prototype is gated by a client-side code. **This is a public repo, so the
gate only keeps casual visitors out — it is not real security** (anyone can read
the source). To change the code, edit the one line in `index.html`:

    var ACCESS_CODE = "cfo-2026";

Default code: **cfo-2026**

## Push to GitHub (run these from this folder)

    git init
    git add -A
    git commit -m "CFO prototype"
    git branch -M main
    git remote add origin https://github.com/VassilisTserkezis/cfo.git
    git push -u origin main

(Create the empty repo `cfo` on GitHub first — no README/gitignore.)

## Turn on Pages
Repo → Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
Live in ~1 min at: https://vassilistserkezis.github.io/cfo/

The `.nojekyll` file must stay — without it Pages ignores the `_ds/` folder and
pages render unstyled.

## How the gate works
- `index.html` is the code screen. On the right code it sets a browser flag and
  forwards you in (deep links preserved via `?next=`).
- `gate.js` sits at the top of every page and bounces you to `index.html` if the
  flag isn't set — so direct links to inner pages are gated too.
- The flag is stored per-browser (localStorage), so viewers enter it once.
