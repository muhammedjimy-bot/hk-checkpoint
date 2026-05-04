# HK — Checkpoint & Wayforward

Static web presentation generated from `HK - Checkpoint & Wayforward.pptx`.

## View

Open `index.html` in any modern browser, or deploy via GitHub Pages.

Live URL after enabling Pages: `https://<owner>.github.io/<repo>/`

## Controls

| Key | Action |
|-----|--------|
| `→` `Space` `PageDown` | Next slide |
| `←` `PageUp` | Previous slide |
| `Home` / `End` | First / last slide |
| `F` | Toggle fullscreen |
| `V` | Open embedded videos |
| `Esc` | Exit fullscreen / close dialog |

Touch: swipe left / right.

URL hash is the slide number — `#42` jumps straight to slide 42 and is shareable.

## Structure

```
.
├── index.html          single-page viewer
├── assets/
│   ├── style.css
│   └── app.js
├── slides/             slide-01.png … slide-89.png (rendered at 150 DPI)
└── media/              video-01.mp4 … video-04.mp4 (extracted from deck)
```

## How this was built

1. PPTX → PDF via `soffice --headless --convert-to pdf`
2. PDF → 89 PNGs via `pdftoppm -png -r 150`
3. Embedded videos extracted from `ppt/media/` inside the .pptx zip
4. Vanilla HTML / CSS / JS viewer — no build step, no framework

## Deploy to GitHub Pages

In the repo settings → Pages → set Source to `Deploy from a branch`, branch `main`, folder `/ (root)`. Save. Pages URL appears within ~1 minute.
