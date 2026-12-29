# The Royal Debut of Jamilla Francesca Catubay

A royal-red and champagne-gold invitation website for Jamilla's 18th birthday (January 24, 2027).
It is built with plain HTML, Tailwind CSS and vanilla JavaScript, so there is no build step to run while you edit.

```
jamilla-debut/
├── index.html                 ← page structure and all section text
├── style.css                  ← 3D envelope, frames, animations, ornaments
├── script.js                  ← CONFIG (edit here!) + all interactivity
├── assets/
│   ├── audio/royal-waltz.mp3  ← background music (original placeholder waltz)
│   ├── images/                ← replaceable placeholder images (.svg)
│   └── icons/favicon.svg
├── google-apps-script/
│   └── Code.gs                ← RSVP → Google Sheets receiver
└── tailwind/input.css         ← only for the optional production build
```

---

## 1. Open and test it locally

**Quickest:** double-click `index.html`. It opens in your browser and everything works, though you need an internet connection for the fonts, Tailwind and the icons.

**Recommended:** use a small local server so it behaves like the real site.
- **VS Code:** install the *Live Server* extension → right-click `index.html` → **Open with Live Server**.
- **Python:** in the `jamilla-debut` folder run `python -m http.server 8000`, then open <http://localhost:8000>.

> The envelope intro shows once per browser tab. To see it again, open the page in a new tab. Links such as `index.html#rsvp` skip the intro and go straight to that section.

---

## 2. Edit the event details (one place)

Open **`script.js`**. Everything you're likely to change is in the `CONFIG` object at the top.

| Setting | What it does |
|---|---|
| `event.startISO` | Countdown target, calendar file and Google Calendar link. Keep the `+08:00` (Philippine time). **6:00 PM is a placeholder.** |
| `event.timeLabel` / `dateLabel` | The text shown on the page |
| `event.durationHours` | End time in the calendar file |
| `venue.*` | Venue name, address, description and directions (see section 4) |
| `rsvp.endpoint` | Your Google Apps Script URL (see section 5) |
| `rsvp.deadline` | Appears in the FAQ and the RSVP section |
| `program` | The 12 program items: time, title, description and [Lucide icon](https://lucide.dev/icons) |
| `traditions.roses / bills / candles / gifts` | The **18 names** shown in each tradition's boxes, plus the box icon and the small role line ("Rose 3 of 18") |
| `music` | Background music file, volume and autoplay on/off |

Everything else (the welcome text, FAQ answers, the letter, gift ideas and dress-code notes) is plain text in `index.html`. Each section is labelled with a comment like `<!-- 8. THE 18 TRADITIONS -->`.

---

## 3. Replace the images

Every image is a placeholder in `assets/images/`.

1. Put your photo in `assets/images/`, for example `portrait.jpg`.
2. In `index.html`, change the matching `src`, for example `assets/images/portrait.svg` → `assets/images/portrait.jpg`.
   You can also save your photo with the **same name** as the placeholder, but it has to be a real `.svg`. Changing the `src` is easier.

| Placeholder | Where it's used | Best shape |
|---|---|---|
| `portrait.svg` | Hero portrait frame | Portrait 3:4 (e.g. 900×1200) |
| `map.svg` | Venue map | Landscape (e.g. 1200×870); a screenshot from Google Maps works well |
| `tradition-roses/bills/candles/gifts.svg` | The 18 Traditions cards | 4:3 |
| `outfit-1…4.svg` | Dress-code inspiration | Portrait 3:4 |
| `gallery-1…8.svg` | Gallery | Any shape. Photos are cropped to fit. |

**Gallery tips** (in `index.html`, section 9):
- `data-caption="…"` and the `<span class="gallery-item__cap">` text set the captions.
- Size classes: `g-big` (2×2), `g-tall` (tall), `g-wide` (wide), or none (small). Add `is-gold` for a gold frame instead of the white polaroid frame.
- To add more photos, copy one `<button class="gallery-item …">…</button>` block. The lightbox picks it up automatically.

Keep photos under about 400 KB each so the site loads quickly on mobile data. Exporting as JPG or WebP at 80% quality is plenty.

---

## 3b. Background music

The site comes with **royal-waltz.mp3**, a short original instrumental that loops. To use your own song:

1. Copy your MP3 into `assets/audio/`, e.g. `assets/audio/our-song.mp3`.
2. In `script.js`, set `CONFIG.music.src = 'assets/audio/our-song.mp3'`. You can also change `volume` (0 to 1).

**About autoplay:** every major browser (Chrome, Safari, iPhone, Android) blocks sound until the visitor taps the page. The site tries to play right away. If the browser blocks it, the music starts on the guest's **first tap**, which is usually the envelope seal, and fades in gently. The gold music button at the bottom-left lets guests pause or resume, and the site remembers their choice during the visit. To turn music off completely, set `autoplay: false` or `src: ''`.

Use music you have the right to share. Keep the file under about 3 MB, since a 128 kbps MP3 loads fast on mobile data.

---

## 3c. The 18 Traditions and the celebrant's letter

- Each tradition (18 Roses, 18 Blue Bills, 18 Candles, 18 Gifts) is its own section with 18 name boxes. Edit the names in `CONFIG.traditions` in `script.js`, and replace each `'Gentleman 1'`, `'Lady 1'` or `'Guest 1'` with a real name. The section titles, descriptions and photos are in `index.html` (search for `18 Roses` and so on).
- **A Message from Jamilla** starts as a sealed letter. Guests tap it to open the message, and "Fold the letter" closes it again. The letter text is in `index.html`, inside `<article class="letter">`.

---

## 4. Set up Google Maps directions

In `script.js` → `CONFIG.venue`, use **one** of these:

- **Option A (most accurate):** open the venue in Google Maps → **Share** → **Copy link**, then paste it into `directionsUrl`.
- **Option B:** type the place into `mapsDestination`, e.g. `'Grand Ballroom, Some Hotel, Malolos, Bulacan'`. The button opens Google Maps directions to it. If you leave both empty, the button uses `address`.

Until you set a venue, **Get Directions** shows a "coming soon" message instead of opening a broken link.

---

## 5. Connect the RSVP form to Google Sheets

Until this is done, the form clearly says that RSVP isn't connected and **does not** pretend to submit.

1. Go to <https://sheets.google.com> and create a new spreadsheet, e.g. *Jamilla Debut RSVPs*.
2. In that sheet, go to **Extensions → Apps Script**.
3. Delete the starter code in `Code.gs`, paste in **all** of `google-apps-script/Code.gs`, then click **Save**.
4. Choose `setupSheet` in the function dropdown, then click **Run**. Approve the permissions. Google may show *"Google hasn't verified this app"*: click **Advanced → Go to … (unsafe)**. This is expected because it's your own script. An **RSVP** tab with headers appears in your sheet.
5. Click **Deploy → New deployment** → the gear icon → **Web app**.
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
   - Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.
6. Paste the URL into `script.js`:
   ```js
   rsvp: {
     endpoint: 'https://script.google.com/macros/s/XXXXXXXX/exec',
     ...
   }
   ```
7. Test it. Open the URL in your browser and you should see `"status":"ok"`. Then submit a test RSVP on the site and check that a new row appears in the sheet.

**If you edit `Code.gs` later:** go to **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. The URL stays the same. If you create a *new* deployment instead, you get a new URL.

The sheet records: **Timestamp** (server time), **Full Name**, **Attendance** (Attending / Not Attending) and the guest's device time. A hidden "honeypot" field quietly drops spam bots. Text that starts with `=`, `+`, `-` or `@` is stored as plain text so it can't run as a formula.

---

## 6. Tailwind: prototype vs. production

`index.html` uses the **Tailwind Play CDN** (`@tailwindcss/browser`). It builds the CSS in the visitor's browser, which is great while you're designing and editing. It is **meant for development and prototyping only**: it adds a script download and a short delay on every visit.

### Production Tailwind build (recommended before you share the link)

You need Node.js 18 or later.

```bash
cd jamilla-debut
npm install tailwindcss @tailwindcss/cli
npx @tailwindcss/cli -i ./tailwind/input.css -o ./tailwind.css --minify
```

Then in `index.html`:
1. **Delete** the `<script src="…@tailwindcss/browser…">` tag and the `<style type="text/tailwindcss">…</style>` block.
2. **Add** this line just above the `style.css` link:
   ```html
   <link rel="stylesheet" href="tailwind.css" />
   ```

Run the build command again whenever you add new Tailwind classes.

---

## 7. Put it online (free)

Any static host works. You're uploading the whole `jamilla-debut` folder.
- **Netlify Drop:** <https://app.netlify.com/drop>. Drag the folder in and you get a link.
- **GitHub Pages:** push the folder to a repository, then go to **Settings → Pages → Deploy from branch**.
- **Vercel / Cloudflare Pages:** import the folder as a static site with no build command.

---

## Features checklist

- 3D envelope: the flap opens, the card rises out and comes forward, and the gold curtain leads into the site.
- Gold-framed floating portrait with 3D tilt, floating gold particles and sparkles, and hero parallax.
- Live countdown with gold progress dials to Jan 24, 2027 in PH time (UTC+8), with a celebration message when it reaches zero.
- January 2027 calendar with the 24th highlighted, a downloadable `.ics` file and a Google Calendar link.
- Venue section with Google Maps directions and copy-address.
- Event detail cards, a 12-item program timeline with a gold progress line, and a dress-code palette.
- The 18 Traditions as four sections with 18 name boxes each, background music with a play/pause button, a tap-to-open celebrant letter, an editorial gallery with a lightbox (keyboard, swipe, previous/next, close) and a FAQ accordion.
- RSVP form with validation, a loading state, double-submit protection, success and error messages, and Google Sheets saving.
- Responsive from phones to desktops, with keyboard and screen-reader friendly controls. It respects `prefers-reduced-motion`.
