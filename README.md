# Heirloom Indian Digital Wedding Invitation Platform

A cinematic, mobile-first Indian digital wedding invitation built with **React, Vite, TypeScript, Tailwind CSS, GSAP (with ScrollTrigger), and CSS 3D transforms**. Designed to open smoothly from a WhatsApp link on Android and iPhone browsers while keeping per-customer onboarding fast and clean.

> No backend is required in the prototype. RSVP runs behind an honest adapter interface ready for **Supabase**.

---

## Features

- **Cinematic 6–7 s Entrance Sequence (`100dvh` + safe-area insets)**
  - Layered sage (`#C5CBB0`) and blush (`#F2DCE2`) embossed double doors with scalloped Indian arches, champagne gold moldings (`#C9AA79`), and a split central quatrefoil plaque reading **TAP TO OPEN**.
  - True CSS 3D outer-hinged doors with beveled door thickness and shifting light/shadow overlays.
  - Pleated blush silk curtains with beaded scalloped pelmet/valance and golden braided tassels that gather laterally with compression, subtle sway, and a trailing hem (no opacity fade).
  - Staged courtyard typography reveal (*Together with their families → bride → & → groom → request line → date → Scroll to explore*).
  - Full-screen tappable control + keyboard support (`Enter` / `Space`), **Skip** button, `Open without music` choice, always restarts cleanly from closed doors on page refresh, W-shaped blush silk curtains tied by a golden center bow that gather and **stay permanently framing the courtyard hero**, sequential staggered text reveal, guaranteed scroll-lock release even if an animation errors, and instant reveal for `prefers-reduced-motion`.
- **Replaceable Entrance Artworks**
  - All door, plaque, curtain, valance, and courtyard layers ship as ultra-lightweight SVG + CSS (well under 1 MB).
  - Drop in custom illustrated artwork per wedding via `entranceAssets` in `config.ts` without touching component code.
- **Complete Continuous Invitation**
  1. Main Invitation card with double-gold scalloped Indian arch frame, optional `?to=Sharma%20Family` plain-text greeting, parents' and grandparents' names.
  2. Couple section (two-column desktop, stacked mobile) with arched portraits, bios, and optional story timeline.
  3. Events section supporting any number of ceremonies (Haldi, Mehendi, Sangeet, Shubh Vivah, Reception) with date, time, per-event venue override, dress code, note, **Directions**, and **Add to Calendar** (Google Calendar + `.ics` download).
  4. Venue section with address, city, note, and Google Maps link.
  5. Gallery section with responsive WebP `srcset`, lazy loading, reserved aspect ratios (`CLS = 0`), and touch-swipe + keyboard lightbox.
  6. Exact timezone countdown (e.g. `2027-02-14T19:30:00+05:30`) with a graceful completion message once passed.
  7. RSVP form behind an adapter (`DemoRsvpAdapter` displays an honest *"Demo only: your response was not saved."* banner; `SupabaseRsvpAdapter` ready to enable).
  8. Closing message with names, date, family blessings, and **Replay Entrance**.
- **Optional Audio & Instant Language Toggle**
  - Audio starts **only** after the guest taps. Built-in gentle Raag Yaman inspired Web Audio ambience (license-free) with smooth fade-in, tab-visibility pause, and floating mute button — or drop in any licensed `.mp3` via `music.src`.
  - **EN / हिं** toggle switches UI & prose instantly while preserving reading position. Names and addresses are never auto-translated.
- **Build-Time Link Previews & SEO Safety**
  - `scripts/build-wedding-pages.mjs` generates `dist/<slug>/index.html` with exact Open Graph / Twitter Card tags for WhatsApp previews (since WhatsApp does not run JS).
  - Includes `<meta name="robots" content="noindex, nofollow, noarchive">`, `X-Robots-Tag`, and `public/robots.txt`.

---

## Development & Build Commands

```bash
npm install
npm run dev              # Local dev server
npm run optimize-images  # Resize & compress wedding photos -> responsive WebP + OG 1200x630 JPG
npm run build            # optimize-images + tsc + vite build + static per-wedding HTML meta pages
npm run preview          # Preview production build locally on port 4173
```

---

## How to Add a New Wedding (Step by Step)

1. **Duplicate the sample wedding folder**
   ```bash
   cp -r src/weddings/aanya-weds-vihaan src/weddings/meera-weds-kabir
   ```
2. **Replace photos** in `src/weddings/meera-weds-kabir/assets/` (keep clean filenames such as `couple-bride.jpg`, `couple-groom.jpg`, `event-haldi.jpg`, `gallery-couple-arch.jpg`).
   - Run `npm run optimize-images` (or `npm run build`) to automatically produce `480w`, `800w`, `1200w` WebP files, a `800w` JPEG fallback, and a `1200×630` `og-preview.jpg` inside `public/optimized/meera-weds-kabir/`.
3. **Edit `src/weddings/meera-weds-kabir/config.ts`**
   - Update `slug` (`'meera-weds-kabir'`), `meta` (title, description, `ogImage`, optional `siteUrl`), `theme`, `couple`, `date` (use exact ISO offset like `'+05:30'`), `invitation`, `events`, `venue`, `gallery`, `countdown`, `rsvp`, `closing`, `music`, and `en` / `hi` copy.
   - Omit any optional field or leave arrays empty to hide that element or section cleanly.
4. **Register the wedding** in `src/config/registry.ts`:
   ```ts
   import { meeraWedsKabir } from '../weddings/meera-weds-kabir/config';

   export const WEDDING_REGISTRY: Record<string, WeddingConfig> = {
     [aanyaWedsVihaan.slug]: aanyaWedsVihaan,
     [meeraWedsKabir.slug]: meeraWedsKabir,
   };
   ```
5. **Add a Vercel rewrite** in `vercel.json` so WhatsApp receives the static meta-tagged HTML for that URL:
   ```json
   { "source": "/meera-weds-kabir", "destination": "/meera-weds-kabir/index.html" },
   { "source": "/meera-weds-kabir/", "destination": "/meera-weds-kabir/index.html" }
   ```
6. **Personalised guest links**: share `https://yourdomain.com/meera-weds-kabir?to=Sharma%20Family`. The `?to=` value is rendered strictly as plain text (capped to 64 chars, control chars stripped).

> **Tip for WhatsApp previews:** Set `SITE_URL=https://yourdomain.com` in your Vercel environment variables (or `meta.siteUrl` in `config.ts`) so `og:image` and `og:url` resolve to absolute HTTPS URLs.

---

## Optional Drop-In Artwork Specifications

Leave `entranceAssets` commented out to keep the crisp SVG + CSS art. If commissioning custom illustrated artwork, export files with the following dimensions and formats:

| Config Key | Ideal Dimensions | Aspect Ratio | Format | Notes |
| --- | --- | --- | --- | --- |
| `leftDoor` | `720 × 1600 px` | `9 : 20` | WebP (q80) or PNG | Keep right edge flush with center seam. |
| `rightDoor` | `720 × 1600 px` | `9 : 20` | WebP (q80) or PNG | Keep left edge flush with center seam. |
| `plaque` | `560 × 480 px` | `7 : 6` | Transparent WebP or PNG | Centered symmetrical quatrefoil; auto-clipped left/right across both doors. |
| `leftCurtain` | `900 × 1800 px` | `1 : 2` | Transparent WebP or PNG | Vertical silk folds; leave slight edge padding for sway. |
| `rightCurtain` | `900 × 1800 px` | `1 : 2` | Transparent WebP or PNG | Mirrored vertical silk folds. |
| `backdrop` | `1080 × 1920 px` | `9 : 16` | WebP (q78) | Courtyard/garden scene; keep upper center quiet and bright for reveal text. |

Target total size for all custom entrance files combined: **under 1 MB** (excluding music).

---

## Enabling Real RSVP Storage (Supabase)

1. Create a `wedding_rsvps` table in Supabase:
   ```sql
   create table wedding_rsvps (
     id uuid primary key default gen_random_uuid(),
     wedding_slug text not null,
     name text not null,
     attending boolean not null,
     guest_count integer not null default 1,
     message text,
     language text not null default 'en',
     created_at timestamptz not null default now()
   );
   ```
2. Add Row Level Security allowing anonymous `INSERT` (and restricting `SELECT` to authenticated wedding owners).
3. Add environment variables in Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Set `rsvp.mode = 'supabase'` in the wedding's `config.ts`.

---

## Manual Real-Device Verification Checklist

Run these checks after deploying to Vercel before sharing with a client:

### Android (Chrome & WhatsApp In-App Browser)
- [ ] Paste the HTTPS link into a WhatsApp chat; verify title, description, and 1200×630 preview image appear before tapping.
- [ ] Open directly from WhatsApp in-app browser; confirm doors fill `100dvh` with no address-bar cropping or white gaps.
- [ ] Tap **TAP TO OPEN** — verify 3D door hinge swing, door thickness edge, smooth curtain gather (no lag/stutter/fade), and staged text reveal (~6–7 s).
- [ ] Verify audio starts gently after tap, pauses when locking phone or switching tabs, and mutes cleanly via the floating button.
- [ ] Test **Open without music** on a fresh incognito/session load.
- [ ] Test **Skip** button mid-animation and confirm page scrolling unlocks immediately.
- [ ] Refresh within the same tab; confirm entrance does not replay automatically.
- [ ] Rotate phone to landscape (`667×375` / `844×390`) and back; confirm no clipping, horizontal overflow, or stuck scroll.
- [ ] Toggle **EN / हिं** halfway down the Events section; verify Hindi Devanagari renders crisply without reloading or losing scroll position.
- [ ] Tap **Directions** (opens Maps app/tab) and **Add to Calendar** (both Google Calendar link and `.ics` download).
- [ ] Swipe gallery photos inside the lightbox.
- [ ] Submit an RSVP with empty name (validation appears) and valid details (demo notice or Supabase confirmation).

### iPhone (Safari & WhatsApp In-App Browser)
- [ ] Verify `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)` keep **Skip**, **EN / हिं**, and music buttons clear of Dynamic Island / notch / home indicator.
- [ ] Verify Web Audio / MP3 music unlocks cleanly on the door tap gesture.
- [ ] Verify `100dvh` behaves smoothly as Safari's bottom bar collapses on scroll.
- [ ] Verify `.ics` calendar file opens cleanly in Apple Calendar.
- [ ] Enable iOS *Settings → Accessibility → Motion → Reduce Motion* and reload; confirm the invitation reveals immediately without heavy animation.

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab.
2. Import the project in Vercel (Framework Preset: **Vite**).
3. Build command: `npm run build` · Output directory: `dist`.
4. Add `SITE_URL` (your production HTTPS domain) and optional Supabase variables.
5. Deploy!
