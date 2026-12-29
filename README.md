# Sahil with Kamini — Wedding Invitation Website

Complete single-page wedding invitation website for **Sahil & Kamini (सामी)** on **29.01.2027**.

## Project Structure

```text
d:\marrige\
├── index.html          # All sections (Cover, Hero, Groom & Bride, Countdown, Events, Gallery, Footer)
├── style.css           # Vintage floral theme, animations, responsive layout & lightbox styles
├── script.js           # Cover open/reopen, live countdown, scroll reveals, lightbox & photo config
├── README.md           # Setup & customization guide
└── images\
    ├── frontPage-image.jpg   # Cover invitation poster (सामी, Sahil with Kamini, 29.01.2027)
    ├── hero_bg.jpg           # Full-screen hero banner backdrop
    ├── floral_bg.jpg         # Fixed vintage floral & lotus background
    ├── mandva_ropan.jpg      # Mandva Ropan ceremony icon
    ├── mameru.jpg            # Mameru ceremony icon
    └── hastmelap.jpg         # Hastmelap ceremony icon
```

## How to Customize Your Details

1. **Parents' Names, Venue & Google Maps Links (`index.html`)**
   - Search for `<!-- EDIT:` comments in `index.html` to update:
     - Sahil's & Kamini's parents' names
     - Venue name, address, and `https://maps.google.com` links for **Mandva Ropan**, **Mameru**, and **Hastmelap**
     - Ceremony dates/times if needed

2. **Add Your Personal Photos (`script.js`)**
   - Copy your photos into `d:\marrige\images\` (for example: `groom.jpg`, `bride.jpg`, `countdown.jpg`, `gallery_image1.jpg`–`gallery_image4.jpg`).
   - Open `script.js` and fill in the `WEDDING_CONFIG.photos` paths:
     ```js
     photos: {
       groom: "images/groom.jpg",
       bride: "images/bride.jpg",
       countdown: "images/countdown.jpg",
       gallery: [
         { src: "images/gallery_image1.jpg", caption: "Our Happy Moment 1" },
         { src: "images/gallery_image2.jpg", caption: "Our Happy Moment 2" },
         { src: "images/gallery_image3.jpg", caption: "Our Happy Moment 3" },
         { src: "images/gallery_image4.jpg", caption: "Our Happy Moment 4" },
       ],
     },
     ```

3. **Change Countdown Time (`script.js`)**
   - Edit `weddingDate: "2027-01-29T09:30:00+05:30"` in `WEDDING_CONFIG`.

## Run Locally

```powershell
python -m http.server 8765 --directory "d:\marrige"
```

Then open `http://localhost:8765` in your browser.

## Deploy Free to Vercel

1. Push the `d:\marrige` folder to a GitHub repository (or drag-and-drop the folder into Vercel / Netlify).
2. No build step is required — it's pure HTML, CSS, and JavaScript.
