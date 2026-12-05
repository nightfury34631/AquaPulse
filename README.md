# AquaPulse AI

**Know tonight's oxygen risk before you sleep.**

AquaPulse AI is a Bangla-first, mobile-first web app for fish farmers in Bangladesh. Every evening it warns farmers when their pond is likely to run low on dissolved oxygen during the night, explains why in plain Bangla, and tells them what to do, such as skipping the evening feed or running the aerator. It needs no sensors: the planned system combines weather forecasts, a white-plate water-clarity test, pond water photos and feeding logs.

Team **THUNDER**, Bangladesh University of Professionals
Aethermind 2026 National Innovation Challenge · Category: Agro / Agritech · UN SDG Target 2.3

## Links

- Live prototype: https://aqua-pulse-five.vercel.app/
- Video pitch: https://youtu.be/vbJeCIk78FQ
- Pitch deck: https://drive.google.com/file/d/1vo-qyn2w9fsLOe2YQj6mkKTaUwRhW73y/view?usp=sharing
- Repository: https://github.com/nightfury34631/AquaPulse

## Current status: Round 1 static mockup

This repository is our Round 1 submission. It is a **static frontend mockup only**:

- No backend, API routes, database, authentication or AI/ML code.
- All data comes from mock files (`data/mock.ts`); the app makes no API calls.
- Voice-call and SMS alerts are simulated on screen.

The working forecasting model, backend and alert system will be built during the 10-day build phase (11 to 20 December 2026), as the competition rules require.

## Screens

| Screen | Route |
|---|---|
| Landing page | `/` |
| Pond setup | `/setup` |
| Farmer home: tonight's risk (Safe, Watch, Danger) | `/home` |
| Hourly oxygen-risk timeline | `/home/timeline` |
| Daily log: feed, white-plate test, water photo | `/log` |
| Alerts: Bangla voice call and SMS (simulated) | `/alerts` |
| Morning check-in | `/morning` |
| Pond history | `/ponds` |
| Feed-dealer dashboard | `/dealer` |
| How it works (for judges) | `/about` |

## Demo mode

- **Desktop:** a side panel switches between the Safe, Watch and Danger states.
- **Mobile:** add `?demo=1` to any URL to show the demo strip, and `?demo=0` to hide it.
- Bangla is the default language, with an English toggle.

## Tech stack

- [Next.js](https://nextjs.org/) 15 with TypeScript (static export)
- React and react-dom
- [Tailwind CSS](https://tailwindcss.com/) 3
- [Recharts](https://recharts.org/)
- [lucide-react](https://lucide.dev/)
- ESLint, PostCSS, Autoprefixer
- Hind Siliguri font (SIL Open Font License 1.1)
- PWA manifest (no service worker yet)

## Running locally

Requires Node.js 18.18 or later.

```bash
npm install
npm run dev     # start the development server at http://localhost:3000
npm run build   # build the static site into out/
npm run lint    # run ESLint
npx serve out   # preview the static build
```

Deploys to [Vercel](https://vercel.com/) with no extra configuration.

## Project structure

```text
app/          Pages and routes (farmer screens are in the (farmer) route group)
components/   Reusable UI components
lib/          Helper functions
data/         Mock data (data/mock.ts)
public/       Static assets: icons, images, PWA manifest
out/          Static build output (created by npm run build)
```

## AI tools used

As required by Rule 7.2 of the Aethermind 2026 rulebook:

- **Claude Code (Anthropic):** helped scaffold and write the frontend code.
- **Google Antigravity:** used to build the frontend UI.
- **Claude (Anthropic):** pitch deck design support, video editing support, subtitles, and the background music and sound effects (original, generated with code).

## Other tools

- **Microsoft PowerPoint:** pitch deck
- **CapCut:** video editing
- **OBS Studio:** screen recording of the prototype
- **FFmpeg:** video and audio processing
- **Vercel:** hosting
- **Voice-over:** recorded by the team

## Third-party content credits

Shown in the video and pitch deck, with sources credited on screen:

- News reports: The Daily Star, Dhaka Tribune, The Business Standard
- Fish-kill footage: Jamuna Television

## Planned for the build phase (not in this repository yet)

- Open-Meteo weather API
- XGBoost (pond-level risk model)
- SHAP (explaining each forecast)
- OpenCV (water-colour classification from photos)

## License

This project is released under the [MIT License](LICENSE). Dependencies are licensed under MIT, ISC or Apache-2.0, and the Hind Siliguri font under the SIL Open Font License 1.1.
