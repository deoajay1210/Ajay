# 24.12 — A Secret World Made Only For Her ❤️

A fully static, animated birthday website. It opens on a secret PIN screen, and only
the date **2412** unlocks the birthday world inside.

Built with Next.js (App Router, static export), TypeScript, Tailwind CSS 4, Motion and Lucide icons.
There is no backend, no database and no paid API.

---

## 1. Run it

```bash
npm install        # install dependencies (once)
npm run dev        # development server → http://localhost:3000
npm run build      # production build + static export → ./out
npm start          # preview the exported ./out folder locally
```

`npm run build` writes the finished website to the **`out/`** folder. Upload that folder
anywhere that serves static files.

> **Preview the birthday state early:** open `http://localhost:3000/?celebrate=1` to see
> the "IT'S YOUR DAY!" celebration instead of the countdown, on any day of the year.

---

## 2. The story, in order

| # | Chapter | Component | Content lives in |
|---|---------|-----------|------------------|
| 0 | Secret PIN screen | `components/PinUnlockScreen.tsx` | `data/messages.ts → pinScreen`, PIN in `data/config.ts` |
| – | "Welcome…" cinematic moment | `components/IntroScreen.tsx` | `data/messages.ts → intro` |
| 1 | Hero — Happy Birthday | `components/HeroSection.tsx` | `data/messages.ts → hero` |
| 2 | 24.12 identity + countdown | `components/DateDisplay.tsx`, `components/Countdown.tsx` | `data/messages.ts → dateIdentity, countdown` |
| 3 | Photo gallery (polaroids + lightbox) | `components/PhotoGallery.tsx` | `data/gallery.ts` |
| 4 | 10 Tanglish kavithaigal | `components/KavithaiSection.tsx` | `data/poems.ts` |
| 5 | Love letter envelope | `components/LoveLetter.tsx` | `data/messages.ts → letter` |
| 6 | Memory timeline | `components/MemoryTimeline.tsx` | `data/memories.ts` |
| 7 | Birthday cake + wish | `components/BirthdayCake.tsx` | `data/messages.ts → cake` |
| 8 | Secret gift + love coupons | `components/SecretSurprise.tsx` | `data/messages.ts → gift` |
| 9 | Final screen + footer | `components/FinalSection.tsx` | `data/messages.ts → finale, footer` |
| – | Floating music player | `components/MusicPlayer.tsx` | `public/music/romantic.mp3` |

---

## 3. Replace the sample photos

The sample images are pink placeholders in `public/images/`. Replace them with real photos
**using exactly the same file names**:

```
public/images/girl-1.jpg   …   girl-6.jpg
public/images/memory-1.jpg
public/images/memory-2.jpg
```

Tips:
- Portrait photos (4:5, about 1200×1500 px) look best in the gallery; the timeline crops to 16:10.
- Keep each photo under ~500 KB so it loads quickly on phones (any "compress JPG" tool works).
- Captions are in `data/gallery.ts`. To add more photos, drop a file into `public/images/`
  and add an entry there. The timeline's photos are set in `data/memories.ts`.
- If a photo file is missing, the site shows a soft pink placeholder instead of a broken image.

## 4. Edit the Tanglish poems

Open `data/poems.ts`. Each poem looks like this:

```ts
{
  title: "Un Sirippu",
  theme: "Her Beautiful Smile",
  emoji: "🌸",
  lines: [
    "Un sirippu oru chinna mazhai thuli maadhiri...",
    "Adhu vizhundha idathula ellam pookkal pookudhu.",
  ],
},
```

Each string in `lines` is typed out one after another. Add, remove or reorder poems freely —
the selector, counter and dots update by themselves.

## 5. Edit any other text

Every heading, button, the love letter, the cake wish, the gift message, the love coupons
and the final message are in **`data/messages.ts`**. Timeline items are in **`data/memories.ts`**
(the dates there are samples, so put your real ones in).

The PIN and the birthday date are in **`data/config.ts`**:

```ts
pin: "2412",
birthday: { month: 12, day: 24 },
```

## 6. Add background music

1. Rename your song to **`romantic.mp3`**.
2. Put it in **`public/music/`**.

The music never autoplays; it starts only when she taps the floating music button (bottom-left).
Until you add the file, the button plays a soft built-in music-box tune instead, so it always works.
(While the file is missing, the browser console shows one harmless 404 for it. Adding the file fixes that.)

---

## 7. Deploy

### Vercel (easiest)
1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project** and import the repo. Keep the defaults and click **Deploy**.

### Netlify
- **Drag & drop:** run `npm run build`, then drag the `out/` folder onto app.netlify.com/drop.
- **From Git:** import the repo; `netlify.toml` already sets the build command and the `out` folder.

### GitHub Pages
1. Push to a repo with a `main` branch.
2. In the repo, open **Settings → Pages → Source** and choose **GitHub Actions**.
3. Every push to `main` now runs `.github/workflows/deploy-pages.yml` and publishes to
   `https://<your-user>.github.io/<repo-name>/`.

The workflow sets `NEXT_PUBLIC_BASE_PATH=/<repo-name>` so images, music and styles load
from the sub-folder. For a custom domain (or a `<user>.github.io` repo), change that value to `""`.

To build for a sub-folder by hand:

```bash
# macOS / Linux
NEXT_PUBLIC_BASE_PATH=/my-repo npm run build
# Windows PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/my-repo"; npm run build
```

---

## 8. Good to know

- **The PIN is a cute gate, not real security.** It is checked in the browser, so someone who
  reads the page's source code could find it. Don't put anything truly private behind it.
- Unlocking lasts until the page is refreshed. After a refresh she enters 24/12 again.
- Search engines are asked not to index the site (`robots: noindex`), but anyone with the link can open it.
- Animations respect the phone's "Reduce motion" setting: floating particles are hidden and
  the typewriter shows full poems at once.
- The countdown uses her phone's local time and needs no birth year. From 25 to 31 December it
  keeps showing a celebration, then it counts down to the next 24 December.

## 9. Project structure

```
app/
  layout.tsx          fonts, metadata
  page.tsx            renders <Experience />
  globals.css         theme colours, glass, glows, keyframes
  icon.svg            heart favicon
components/
  Experience.tsx      PIN → intro → site flow (site isn't rendered until unlocked)
  PinUnlockScreen.tsx IntroScreen.tsx  HeroSection.tsx  DateDisplay.tsx
  Countdown.tsx  PhotoGallery.tsx  KavithaiSection.tsx  Typewriter.tsx
  LoveLetter.tsx  MemoryTimeline.tsx  BirthdayCake.tsx  SecretSurprise.tsx
  MusicPlayer.tsx  FinalSection.tsx  Navigation.tsx  FloatingHearts.tsx
  Shapes.tsx          heart, petal, sparkle, butterfly SVGs
  ui.tsx              Reveal, SectionHeading, SectionDivider, SmartImage, EmojiText
data/
  config.ts  messages.ts  poems.ts  gallery.ts  memories.ts
lib/
  confetti.ts         tiny canvas confetti + heart bursts
  musicBox.ts         fallback music-box tune (Web Audio)
  random.ts           seeded random for hydration-safe particles
public/
  images/             8 sample photos, replace with yours
  music/              put romantic.mp3 here
```
