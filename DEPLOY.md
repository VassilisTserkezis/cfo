# Deploy to GitHub Pages

1. Upload the CONTENTS of this folder to the repo root (index.html stays at top level).
2. Settings > Pages > Deploy from a branch > main > / (root).
3. Keep the `.nojekyll` file. Without it GitHub ignores the `_ds/` folder and the pages render unstyled.

## Access code (gate.js)
Every page loads `./gate.js` first, which shows the access-code screen.
`gate.js` and `index.html` are NOT part of this package: keep the existing `gate.js` and `index.html` already in the repo (do not delete or overwrite them when replacing the other files). The root `index.html` is the access-code screen.
