# AfroGroovers website – afrogroovers.com

The website of **AFRO GROOVERS**, a Paris association (loi 1901) that runs
*The Afrobeats Experience*, every month in Paris.

Plain HTML, CSS and JavaScript. No build step, no framework: edit a file,
commit, push, and GitHub Pages publishes it.

---

## 1. Where things are

```
/                         Home (index.html)
/gallery/                 The vibe wall (photos + clips)
/about/                   Story, mission, official details
/partners/                Brands, venues, artists, audience numbers
/contact/                 Inboxes, socials, quick answers
/mentions-legales/        Legal notice
404.html                  "Page not found" page
CNAME                     The custom domain (afrogroovers.com) – do not delete
.nojekyll                 Tells GitHub Pages to serve files as they are – do not delete
robots.txt, sitemap.xml   For search engines (add a line to sitemap.xml for a new page)
favicon.png, apple-touch-icon.png, icon-512.png   Browser and phone icons

assets/
  css/
    main.css              The only stylesheet pages load; it imports everything below
    base/                 variables (colours, fonts, sizes), reset, typography, utilities
    layout/               container + grids, header, footer
    components/           buttons, hero, cards, numbers, gallery, venues, details/FAQ
  js/
    main.js               Loaded on every page; starts each module
    modules/              header (solid on scroll + burger), lang (FR/EN), hero-video,
                          clips (play when visible), gallery (filters, load more,
                          full-screen viewer), countdown, motion (reduced-motion helper)
  img/
    brand/                logo-yellow.png, texture-masks.jpg (the poster pattern)
    groovers-2000-2026-11-13/   one folder per event: <event-name>-<yyyy-mm-dd>
    sip-and-groove/, outside/, fete-de-la-musique-2026/, nights/
    posters/              event posters
    venues/               partner venue logos
  video/
    hero-wide.mp4 + hero-wide-poster.jpg   desktop hero (16:9)
    hero-tall.mp4 + hero-tall-poster.jpg   phone hero (9:16)
    clips/                short clips for the vibe wall, each with a .jpg poster
```

Every HTML file starts with a comment saying what the page holds, and every CSS
and JS file starts with a comment explaining what it does.

## 2. Languages (FR / EN)

Every piece of text is written twice, side by side:

```html
<span lang="fr">Rejoindre la liste</span><span lang="en">Join the list</span>
```

Only the active language is shown (rule in `css/base/utilities.css`). Visitors
whose browser is in French see French, everyone else sees English; the FR/EN
switch overrides that and the choice is remembered in their browser. When you add
text, always add both versions.

## 3. Everyday updates

### Before each event: the "Coming up" card (Home)
In `index.html`, find `<!-- EVENTS:` and edit the `event-next` card:
- the date ticket (`SAM.` / `13` / `FÉV. 2027`),
- `data-countdown="2027-02-13"` (the countdown hides itself after the date),
- the title, the line with venue and time,
- the Shotgun button: replace the link with the event's own Shotgun link.

### After each event: the "Last time" card (Home)
Edit the `event-last` card: poster or photo, name, date, venue.

### Add photos to the gallery
1. Make a folder `assets/img/<event-name>-<yyyy-mm-dd>/`.
2. Save each photo twice: `name-800.jpg` (800 px wide) and `name-1600.jpg`
   (1600 px wide), JPG quality about 80.
3. In `gallery/index.html`, copy one `<figure class="wall__item" data-type="photo" …>`
   block and change the paths and the alt text (a short description).

### Add a clip to the gallery
Put `clip-name.mp4` (about 4 s, 480 px wide, no sound) and `clip-name.jpg` (its
first frame) in `assets/video/clips/`, then copy a `data-type="video"` block in
`gallery/index.html`.

### Change the hero video
Replace `assets/video/hero-wide.mp4` (16:9, about 8 s, 1280 px wide) and
`hero-tall.mp4` (9:16, about 12 s, 540 px wide) and their `-poster.jpg` images.
Keep them small (under 2 MB each) and without sound.

### Change the numbers
Home: `<!-- NUMBERS` in `index.html`. Partners: the `band` section in
`partners/index.html`.

### Add a venue logo
Put the file in `assets/img/venues/` and pass it in the venue card
(`<div class="venue__logo"><img src="…"></div>`). Auber Garden has no logo
file yet: its name is shown instead.

### Header and footer
They are copied on every page (6 pages + 404). If you change a menu link or an
email, change it in every file.

## 4. Colours and fonts

All colours and fonts are in `assets/css/base/variables.css`:
green `#2D764A` (main), yellow `#FBB02D`, coral `#E06952`, dark `#1E212B`,
off-white `#FFFFFC`.

**Kenyan Coffee:** the free licence does not allow using the font file on a
website, so titles use **Bebas Neue** (Google Fonts) for now. When you have
the web licence:
1. put the `.woff2` files in `assets/fonts/`,
2. uncomment the `@font-face` block at the top of `assets/css/base/typography.css`
   (check the file name matches).
Titles switch to Kenyan Coffee everywhere; Bebas Neue stays as the fallback.

## 5. Forms (closed for now → email links)

There is no form on the site yet. Each of these is a `mailto:` link that opens
the visitor's email app; swap them for a real form later:

| Where | Link | Goes to |
|---|---|---|
| "Join the list" buttons (header, menu, Home hero, Home newsletter box, Contact card) | `mailto:contact@afrogroovers.com?subject=Inscription newsletter` | contact@ |
| Partner paths + "Let's talk" (Partners), Booking card (Contact) | `mailto:booking@afrogroovers.com?subject=Booking / Partenariat AfroGroovers` | booking@ |
| General card (Contact), official details (About) | `mailto:contact@afrogroovers.com` | contact@ |

## 6. Still missing (placeholders on the site)

- [ ] 13 February 2027 (1-year anniversary): start/end time and the event's Shotgun link
      (the button points to the Shotgun venue page for now)
- [ ] Auber Garden logo file
- [ ] Kenyan Coffee web licence (see section 4)
- [ ] More photos for other events (Sip & Groove, Outside, Fête de la Musique use
      frames taken from the videos, 720 px wide – replace with real photos when you have them)

## 7. Accessibility and phones

- All grids fall back to one column on phones; nothing is wider than the screen.
- Buttons are at least 44 px tall; focus is visible when using a keyboard.
- People who turn on "reduce motion" get no animations, and videos stay on their poster image.
- Images have alt text; decorative ones have `alt=""`.

## 8. Publishing

The site is served by **GitHub Pages** from the `main` branch of
`GuitooStephan/afrogroovers-site`, with the custom domain in `CNAME` and HTTPS
on. DNS (at OVH) points `afrogroovers.com` to GitHub's four A records and `www`
to `guitoostephan.github.io`.

Work on a branch, check it, then merge into `main`: GitHub publishes within a
minute or two.
