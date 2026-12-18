# Masjid-e-Nadeema website

Simple static website (HTML, CSS, JavaScript). No server or database needed, so it works on GitHub Pages.

## Files
- `index.html`, `style.css`, `script.js`: the website
- `data.json`: ALL the content you will edit (timings, announcements, donate, contact, gallery, feedback email)
- `manifest.json`, `sw.js`, `icons/`: Add to Home Screen support and offline use
- `images/`: put gallery photos and the UPI QR here

## 1. Edit data.json
- `timings`: use 24-hour format, for example "13:15". Then set `"sampleTimings": false`.
- `feedbackEmail`: your Gmail address (feedback messages arrive here).
- `announcements`, `contact`, `donate`, `ramzan`: fill what you have. Empty parts show "To be announced" or stay hidden.
- `gallery`: example `[{ "src": "images/masjid1.jpg", "alt": "Masjid front" }]`
- `hijriOffset`: set to -1 or 1 if the Islamic date is a day off from your local moon sighting.

## 2. Feedback to Gmail (one time activation)
1. Put your Gmail in `feedbackEmail`.
2. Publish the site, open it, and send one test feedback.
3. FormSubmit emails you an activation mail. Open it and click Activate.
4. After that every feedback arrives in your Gmail inbox (check Spam once).

## 3. Put it live on GitHub Pages
1. Create a new public repository on GitHub.
2. Upload ALL files of this folder to the repository root (index.html must be at the top level).
3. Repository > Settings > Pages > Source: "Deploy from a branch", Branch: main, folder: / (root) > Save.
4. After about a minute the site is live at https://YOUR-USERNAME.github.io/REPOSITORY-NAME/

To change timings later: edit `data.json` on GitHub (pencil icon) and commit. The site updates in a minute or two.
