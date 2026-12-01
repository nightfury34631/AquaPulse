# AquaPulse AI

**ভোরে মরা মাছ নয়, সন্ধ্যায় সতর্কবার্তা।** *Know tonight's oxygen risk before you sleep.*

AquaPulse AI is a Bangla-first, mobile-first web app for fish farmers in Bangladesh. Every evening it warns the farmer if their pond is at risk of a **night-time oxygen crash** (low dissolved oxygen), explains why in plain Bangla, and tells them what to do: skip the evening feed, run the aerator, and so on. It needs no sensors. The planned system combines the weather forecast, a free "white plate test" of water clarity, a pond water photo and the farmer's feeding log.

This repository is the **Round 1 submission for the Aethermind 2026 National Innovation Challenge**.

> ### ⚠️ Round 1 static mockup — all data is mock data, no backend/AI code yet
> - Frontend only. No backend, API routes, database, authentication or ML/AI code.
> - No network calls to any API. Everything comes from [`data/mock.ts`](data/mock.ts).
> - The water photo is shown as a **local preview only** and is never uploaded. The "analysis result" is mock data.
> - The incoming call and SMS are simulations. No call or SMS is ever sent.
> - The working model (an oxygen budget model plus an XGBoost correction with SHAP reasons) will be built in the 10-day build phase.

## Screens

| Route | Screen |
|---|---|
| `/` | Landing and onboarding |
| `/setup` | Add pond form |
| `/home` | **Farmer home: tonight's risk, reasons, actions** (main screen) |
| `/home/timeline` | Hourly risk timeline (6 PM – 6 AM) and estimated oxygen trend |
| `/log` | Daily log: feed, water photo, white plate test |
| `/alerts` | Simulated incoming call, SMS preview, alert history |
| `/morning` | Morning check-in question |
| `/ponds` | Pond list and pond details with 14-day history |
| `/dealer` | Feed dealer dashboard (desktop) |
| `/about` | How it works (pipeline for judges) |

**Demo mode (for the video):**
- **Desktop:** the panel beside the phone has **অবস্থা বদলে দেখুন** (Safe / Watch / Danger). Each state switches the phone to the pond that has that state tonight (নতুন পুকুর / পূর্ব পুকুর / দক্ষিণ পুকুর), so the pond name and the risk always match. Quick-jump buttons open the alert call, the white plate test and the night timeline on the phone.
- **Mobile:** add `?demo=1` to the URL (for example `/home?demo=1`) to show a small demo strip at the top of the home screen. It sits in the page flow and never covers content. Turn it off with `?demo=0` or from ⚙️.

Bangla is the default language. Switch to English with the **বাংলা / EN** toggle in the desktop side panel, or from ⚙️ (settings) on any phone screen.

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) + TypeScript, with `output: 'export'` for a fully static site
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Recharts](https://recharts.org/) for the hourly risk chart
- [lucide-react](https://lucide.dev/) for icons
- **Hind Siliguri** font via `next/font/google`. It is downloaded at build time and self-hosted, so the browser makes no request to Google.
- React state for app state, plus `localStorage` only for the language choice and demo mode
- PWA manifest and icons. There is no service worker.

## How to run

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm run lint
```

To preview the static build locally, run `npx serve out`.

**Deploy:** import the repository into [Vercel](https://vercel.com/). No configuration is needed, because `npm run build` produces the static `out/` folder.

## Project structure

```
app/            routes (farmer screens live in the (farmer) route group, which shares the phone frame)
components/     RiskCard, ReasonChip, ActionChecklist, RiskTimelineChart, BottomNav, PhoneFrame,
                IncomingCallOverlay, LangToggle, Toast, …
lib/            i18n strings (bn/en) + useT hook, Bangla digit helpers, date and risk helpers
data/           typed mock data (ponds, forecasts, alert history, feed logs, dealer ponds)
public/         PWA manifest and icons
```

## AI tools and third-party libraries used

**Runtime libraries**

| Library | Purpose | License |
|---|---|---|
| next | React framework (static export) | MIT |
| react, react-dom | UI library | MIT |
| recharts | Hourly risk and oxygen-trend charts | MIT |
| lucide-react | Icons | ISC |

**Development tools**

| Tool | Purpose | License |
|---|---|---|
| typescript | Type checking | Apache-2.0 |
| tailwindcss, postcss, autoprefixer | Styling | MIT |
| eslint, eslint-config-next, @eslint/eslintrc | Linting | MIT |
| @types/react, @types/react-dom, @types/node | Type definitions | MIT |

**Font:** Hind Siliguri (Google Fonts), under the SIL Open Font License 1.1.

**AI coding assistants**

- Claude Code (Anthropic) helped scaffold and write the frontend code in this repository.
- _TODO (team): list any other AI tools used and what they were used for._

All illustrations (logo, pond scene, white plate diagram, district map) are original inline SVGs. All people, pond and place-specific data in the app are fictional.

## License

[MIT](LICENSE)
