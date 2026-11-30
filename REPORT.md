# Aina Dayne Marfil · Portfolio · Build report

## How to open it
1. Unzip `AINA_Portfolio.zip` anywhere.
2. In VS Code: **File → Open Folder… → `AINA_Portfolio`**.
3. Right-click `index.html` → **Open with Live Server** (install the "Live Server" extension if you don't have it).
   - XAMPP alternative: copy the `AINA_Portfolio` folder into `C:\xampp\htdocs\`, start Apache, open `http://localhost/AINA_Portfolio/`.
   - Double-clicking `index.html` also works. Only the "Copy email" button falls back to an older copy method there.

No build step, no npm, no frameworks. It's plain HTML, CSS and vanilla JS. The only external request is Google Fonts.

## File structure
```
AINA_Portfolio/
├── index.html            Home: hero, ID badge, tools strip, then previews of each page
├── about.html            About me and quick facts
├── skills.html           Skills & strengths
├── projects.html         Projects grid, filters and case-study pop-up (projects#slug opens one)
├── journey.html          Career timeline
├── awards.html           Awards, certificates (lightbox) and seminars
├── contact.html          Contact card with email and copy button
├── vercel.json           clean URLs on Vercel (/about instead of /about.html)
├── api/stats.js          visit counter + likes (Vercel function, Upstash Redis storage)
├── css/style.css         every style, light and dark theme tokens at the top
├── js/main.js            renders the content, plus filters, modal, lightbox, timeline, theme
├── js/badge.js           the hanging ID badge physics (sway and drag-to-swing)
├── data/site.js          profile, contact links, skills, journey, certificates  ← edit text here
├── data/projects.js      all 8 projects (text, role, tech, awards, images)      ← edit projects here
├── assets/img/me/        aina.webp (badge photo), aina-og.jpg (link preview)
├── assets/img/projects/  32 screenshots, converted to WebP
├── assets/img/certs/     8 certificates, converted to WebP
└── REPORT.md             this file
```

## What was built
- **Multi-page site:** Home, About, Skills, Projects, Journey, Awards and Contact are separate pages that share one header, footer, stylesheet and script. Each page has its own title and link-preview text, and `main.js` only builds the parts that exist on the current page. Home previews every page: an about snippet with the quick facts, the six skill areas (top three skills each), the three award-winning projects, the latest three milestones and a contact band, each with a link to the full page. Each case study has its own address (e.g. `/projects#soilio`), so the home cards open it directly and it can be shared.
- **Visit counter + likes (footer, every page):** "👁 N visits" and a ♥ Like button. One visit is counted per browser session; each browser can like once and press again to take it back (remembered in that browser). Counts live in Upstash Redis connected to the Vercel project; `api/stats.js` stores only the two numbers (no IPs, cookies or visitor data). The row stays hidden until storage is connected.
- **Private visit log:** Vercel Web Analytics (cookie-free) via `/_vercel/insights/script.js` on every page; turn it on in Vercel → project → Analytics, and the page views, countries and devices appear there for the owner only.
- **Big screens:** above 1600px, 2100px and 2600px the content column widens (1320 → 1440 → 1600px) and the text grows a little; the hero is sized by its content and the tools strip sits in the content column, so very wide or zoomed-out windows don't get empty bands.
- **Sticky nav:** an "AM" gradient chip with her name and school (links Home), page links with the current page highlighted, and a light/dark toggle that remembers the choice across pages. It follows the device setting on the first visit. On phones and tablets (900px and narrower) the page links fold into a ☰ menu button that opens a dropdown; it closes on Esc, on a tap outside, or when you pick a page.
- **Hero:** an "Open to internships" pill with a live dot, "Hi, I'm" with **Aina Dayne** in the gradient, her headline, an intro, two buttons and her contact icons.
- **Signature: a hanging ID badge.** It has a lanyard strap and clip, plus a card with a gradient header, her photo, name, role, a details grid (Focus, Location, Leads, Status "Open to work"), a barcode and an ID. It sways gently on its own. You can **drag it to swing** with mouse or touch, and it springs back. The left and right arrow keys nudge it when it's focused.
- **Skills marquee:** an endless strip of her 13 tools and languages that pauses on hover.
- **About:** three paragraphs from her Readme, plus four quick-fact tiles.
- **Skills bento:** six cards. Project Management and QA get the large gradient tiles because they're her main focus.
- **Projects:** filter chips (All / Web / Mobile / IoT / AI with counts). Bantay Dagat is the featured full-width card, with a "Capstone Nominee" ribbon and a 4.37 ISO 25010 badge. SOILIO has a "Champion" ribbon and HEALCARE+ has a "Startup Challenge" ribbon. Phone-first projects show as a row of phone mockups. Each card opens a **case-study modal** with:
  - a screenshot gallery (arrows, thumbnails, keyboard ← →, swipe on phones)
  - the full description
  - her role, tech and tools, and the awards list
- **Career Journey:** a centred timeline with cards alternating left and right. A gradient line fills as you scroll and the dots light up. On phones it becomes a single left-aligned line.
- **Awards & certificates:** the 5 HCI 2025 awards in one sideways-scrolling row, then Bootcamp, DICT and MASTERKEY. Every certificate opens in a lightbox (arrows, Esc). A "Seminars attended" box sits below.
- **Contact:** a big "Let's build something that works." line, her email as a large button, and a **Copy email** button that shows a "Copied!" toast.
- Fade-up scroll reveals with a small stagger.

## Design decisions
- **Direction:** original design, inspired by a bright, airy "animated developer portfolio" reel. It is intentionally the opposite of Miah's dark site with the glowing doors: light, soft, a dotted grid and pastel glows.
- **Palette (light):**
  - background #F7F9FF, surface #FFFFFF, ink #0F172A, muted text #475569
  - signature gradient **#4F46E5 → #2563EB → #0284C7** (indigo → blue → sky)
- **Palette (dark):**
  - background #0B1020, surface #141B2E, ink #EEF2FB, muted #A7B2C8
  - lighter gradient #818CF8 → #60A5FA → #38BDF8
- All text and accent colours meet WCAG AA contrast in both themes. Change the palette in the `:root` and `[data-theme="dark"]` blocks at the top of `css/style.css` (`--accent`, `--accent-2`, `--accent-3`).
- **Fonts:** **Sora** for headings (geometric, friendly) and **DM Sans** for body text.
- **Motion:** one easing curve (`cubic-bezier(.22,1,.36,1)`) everywhere.
  - Badge physics is a damped spring pendulum: stiffness 38, damping 2.4, max ±38°. The pivot sits at the top of the strap, and the idle target is a ±2.2° sine wave.
  - The animation pauses when the badge is off-screen or the tab is hidden.
- **Spacing:** an 8px-based scale, 44px+ touch targets everywhere, and radius steps of 10/16/24/32px.

## Skill used
The **ui-ux-pro-max** skill was **not available** in the environment this was built in. Its standards were applied by hand instead:
- WCAG AA contrast
- 44px touch targets
- visible focus rings
- `prefers-reduced-motion`
- an 8px spacing scale
- two font families

## Review findings and fixes
I checked it in headless Chrome at 1440×900 desktop, 390×844 phone, and in dark mode. There were **no console errors and no horizontal scroll** at either width.

| Found | Fixed |
|---|---|
| Card titles and one-liners ran together on one line | Made them block elements with display-font styling |
| An odd card was left alone on the last project row (and after filtering) | The last orphan card now spans the full row, recalculated on every filter change |
| The Journey timeline had big empty gaps between the alternating cards | Cards on desktop now overlap vertically so the zig-zag is tight |
| The email icon showed twice in the contact card | The contact card now skips the email icon (it already has the big button) |
| On phones the ID badge filled the whole first screen and pushed her name down | On phones, text comes first and the badge sits below with a shorter strap |
| Drag direction | Verified the card swings toward the pointer and springs back |

Accessibility built in:
- skip link
- a single `h1` and proper heading order
- every project card and certificate is a real `<button>`
- modals trap focus, close on Esc, and return focus to where you were
- `aria-pressed` on filters
- alt text on every meaningful image
- reduced motion turns off the sway, marquee, reveals and smooth scroll (the marquee becomes a static wrapped list)

## Left for Aina to fill in
Open `data/site.js`. Any link left as `""` stays hidden and appears automatically once filled in.
- **Phone, LinkedIn, GitHub, Facebook, Instagram:** none were in her zip.
- **CV PDF:** drop it in `assets/` and set `cv: "assets/YourCV.pdf"`.
- **Live demo or source links per project:** in `data/projects.js`, set `links.live` / `links.repo`.
- **Project years:** not given in the Readme, so none are shown.
- **Higher-resolution PilaDrive and SOILIO screenshots:** the originals are only 220 to 670px wide. They are shown at native size in phone/browser frames so they stay sharp, but bigger captures would look better.
- **SOILIO role:** shown as "Documentation", exactly as written in her Readme.

## Image processing
All images were converted to WebP (quality 80, max 1600px wide), and her original files were left untouched.
- The certificates went from 1.5 to 3.2 MB each down to 60 to 155 KB.
- The whole `assets/` folder is about 2.4 MB.
