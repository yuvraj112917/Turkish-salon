# Turkish Family Salon — Website

Static marketing website for **Turkish Family Salon**, Sanpada, Navi Mumbai.

- **Address:** Shop No. 22/23, Galleria Plot, 13, Chatrapati Shivaji Marg, opposite Millenium Tower, Sector 8, Sanpada, Navi Mumbai, Maharashtra 400705
- **Phone:** +91 97024 93907 / +91 98206 65498
- **Hours:** Mon 11:00 AM – 10:00 PM · Tue–Sun 8:30 AM – 10:00 PM
- **Rating:** 4.8 / 5 from 570 Google reviews

## Structure

```
index.html      Single-page site (hero, about, services, gallery, reviews, booking, contact)
styles.css      All styling, responsive breakpoints, print styles
script.js       Nav, service tabs, gallery lightbox, live open/closed status, booking form
images/         Salon photos from the Google Business listing
.nojekyll       Tells GitHub Pages to serve files as-is (no Jekyll processing)
404.html        Branded not-found page
```

## Running locally

No build step. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

## Deploying

The site is served from the `main` branch root via GitHub Pages:

**Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)`**

Live URL: https://yuvraj112917.github.io/Turkish-salon/

## Notes

- Service prices are **indicative starting prices** from the salon's published catalogue. Replace them with the full rate card when available.
- The booking form opens WhatsApp with a pre-filled message. It does not store or email submissions — that would require a backend.
- The map is an OpenStreetMap embed (no API key required). Swap in a Google Maps embed if you have a key.
