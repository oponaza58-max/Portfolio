# IRLEC® — 3D Studio Portfolio

Minimalist obsidian + liquid-chrome portfolio for a developer / digital studio. Fixed flagship price anchor: **50 000 ₸**.

## Stack

- React 19 + TypeScript + Vite + Tailwind CSS
- Three.js + `@react-three/fiber` + `@react-three/drei` (procedural chrome studio lighting — no external HDR downloads)
- Framer Motion (`layoutId` tabs, spring entrances, `useScroll` + `useTransform` parallax)
- Official React Bits components:
  - `src/components/LineSpiral/` (WebGL2, silver palette, mouse interaction + click burst)
  - `src/components/FoldSend/` (animated paper-plane send button wired to order form)
- Lucide React icons
- Local fonts (Plus Jakarta Sans, Manrope with Cyrillic, JetBrains Mono)

## Included live case studies

All three demos supplied in the brief are bundled locally (with their images, video and `.bin` geometry downloaded into `public/demos/*/`) and run in a full-screen interactive modal:

1. **The Wishing Tree** — `public/demos/wishing-tree/`
2. **Auvane** — `public/demos/auvane/` (first shader compile on software WebGL can take 5–25 seconds)
3. **Nocturne — Cold Brew** — `public/demos/nocturne/`

## Run

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Customize before publishing

Edit `src/config.ts`:

- Contacts are configured for **Назар**: Telegram `@irlec` (`t.me/irlec`) and WhatsApp `+7 747 189 7066` (`wa.me/77471897066` with prefilled brief). Email links were intentionally removed.
- `orderEndpoint` or env `VITE_ORDER_ENDPOINT` — URL of a POST endpoint returning HTTP 2xx. Until configured, the form runs in honest demo mode: validates fields, stores the brief in `localStorage` (`irlec_inquiries`) and offers Telegram / Email / Copy handoff.

Site copy is bilingual (EN / RU) in `src/i18n.tsx`.

## Credits

See `CREDITS.md`.
