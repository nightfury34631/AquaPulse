# Prompt for the coding agent — AquaPulse AI Round 1 frontend mockup

Copy everything below this line into the coding agent.

---

## 1. What you are building

Build a **static, clickable frontend mockup** of **AquaPulse AI**, a Bangla-first web app (mobile-first PWA style) for fish farmers in Bangladesh. It warns farmers in the evening if their pond is at risk of a **night-time oxygen crash** (low dissolved oxygen), explains why, and tells them what to do.

This is for the **Round 1 submission of the Aethermind 2026 National Innovation Challenge**. Judges will open the deployed link and also see it in a 3-minute video. It must look polished, work smoothly on a phone screen, and clearly show the core user flow.

**One-line product idea:** "Know tonight's oxygen risk before you sleep" (Bangla: "ভোরে মরা মাছ নয়, সন্ধ্যায় সতর্কবার্তা।"). No sensors are needed. The app combines the weather forecast, a free "white plate test" of water clarity, a pond water photo, and the farmer's feeding log to forecast tonight's risk.

## 2. HARD RULES (competition rules — do not break)

1. **Frontend only.** No backend, no server routes, no API routes, no database, no authentication service, no ML/AI code of any kind.
2. **No network calls to any API.** Do not call Open-Meteo, maps APIs, analytics, or anything else. All data comes from local mock JSON/TS files in the repo.
3. **No `app/api` folder, no server actions, no `fetch()` to external URLs.** Use `output: 'export'` so the site is fully static.
4. Photo "capture" may use a normal `<input type="file" accept="image/*" capture="environment">` and show a **local preview only**. Never upload it anywhere. The "analysis result" shown after it is mock data.
5. Add an **MIT LICENSE** file.
6. Write a **README.md** that includes: project description, "Round 1 static mockup — all data is mock data, no backend/AI code yet", tech stack, how to run, and a section **"AI tools and third-party libraries used"** listing every library, plus the AI coding assistants used to help write the code (leave a placeholder line for the team to complete).
7. Don't use real people's names, real company logos, or any copyrighted images. Use simple SVG illustrations or icons.

## 3. Tech stack

- **Next.js (App Router) + TypeScript**, configured with `output: 'export'` for static hosting on **Vercel**
- **Tailwind CSS**
- **Recharts** for the hourly risk chart
- **lucide-react** for icons
- **Font:** "Hind Siliguri" (Bangla + Latin) via `next/font/google`, with weights 400, 500, 600 and 700
- No component libraries that need a server. shadcn/ui-style components written locally are fine.
- State: React state + `localStorage` (wrapped in try/catch) only for the language choice and demo mode.

## 4. Language (i18n)

- **Bangla is the default**, with an English toggle (বাংলা / EN) in the header of every screen.
- Put all UI strings in `/lib/i18n.ts` as `{ bn: {...}, en: {...} }` and use a small `useT()` hook. No i18n library is needed.
- Use **Bangla digits** (০১২৩৪৫৬৭৮৯) when the language is Bangla, with a helper `toBnDigits()`.
- Keep the Bangla natural and simple, the way a farmer speaks. Exact strings are given in section 8.

## 5. Design system

**Feel:** calm, trustworthy, rural-friendly, modern. Large text, big tap targets, icons next to every label. It should be readable by farmers with low literacy.

**Colours (define as Tailwind theme tokens):**
- Primary (water blue): `#0E7490`, darker `#155E75`, light background `#ECFEFF`
- Risk Safe (green): `#16A34A`, background `#DCFCE7`
- Risk Watch (amber): `#D97706`, background `#FEF3C7`
- Risk Danger (red): `#DC2626`, background `#FEE2E2`
- Text `#0F172A`, muted text `#475569`, borders `#E2E8F0`, page background `#F8FAFC`

**Type:** body 16px minimum, card titles 18–20px, the main risk number 48–56px bold.

**Shapes:** rounded-2xl cards, soft shadow-sm, 16px padding, 12–16px gaps.

**Layout:**
- On mobile, full-width screens with a bottom navigation bar of 4 tabs: হোম (Home), লগ (Log), সতর্কতা (Alerts), পুকুর (Ponds).
- On desktop (≥1024px), show the farmer app centred inside a **phone frame** (about 390×844) with a short product explanation beside it. The dealer dashboard (section 7.8) is a full-width desktop page.

**Accessibility:**
- Colour must never be the only signal. Always pair it with an icon and a word (নিরাপদ / সতর্ক থাকুন / বিপদ).
- WCAG AA contrast, focus states on everything, `aria-label`s on icon buttons.

**Motion:** subtle only. A gentle pulse on the red risk badge and smooth transitions between states.

## 6. Routes / pages

```
/                    → Landing + onboarding (welcome)
/setup               → Add pond form
/home                → Farmer home (tonight's risk)  ← main screen
/home/timeline       → Hourly risk timeline (can also be a section/sheet on /home)
/log                 → Daily log: feed, water photo, white plate test
/alerts              → Alerts: simulated incoming call, SMS preview, history
/morning             → Morning check-in question
/ponds               → Pond list (3 mock ponds) + pond details
/dealer              → Feed dealer dashboard (desktop)
/about               → How it works (for judges): pipeline explained simply
```

## 7. Screen-by-screen specification

### 7.1 Landing / onboarding (`/`)
- Logo: a simple SVG water drop with a pulse line inside. Name "AquaPulse AI".
- Tagline (bn): "ভোরে মরা মাছ নয়, সন্ধ্যায় সতর্কবার্তা।"
- Three steps with icons:
  - ① "প্রতিদিন ১ মিনিটে খাবারের হিসাব দিন"
  - ② "সন্ধ্যায় জানুন আজ রাতের অক্সিজেন ঝুঁকি"
  - ③ "বিপদ হলে বাংলায় ফোন কল পাবেন"
- Language choice buttons and a primary button "শুরু করুন" (→ /setup). A secondary link "ডেমো দেখুন" (→ /home with demo data).
- A small line at the bottom: "কোনো সেন্সর লাগবে না".

### 7.2 Add pond (`/setup`)
A form with large inputs. It saves to state only and never submits anywhere.
- পুকুরের নাম (e.g. "দক্ষিণ পুকুর")
- আয়তন (শতাংশ), with a number stepper
- গড় গভীরতা (ফুট)
- মাছের প্রজাতি: chips for পাঙাশ, তেলাপিয়া, কই, শিং, পাবদা, রুই-কাতলা
- মাছের সংখ্যা (approx.) and গড় ওজন (গ্রাম)
- এরেটর আছে? হ্যাঁ / না toggle
- এলাকা: a dropdown of উপজেলা (mock list: ত্রিশাল, মুক্তাগাছা, ফুলপুর, ঝিকরগাছা, শার্শা, অভয়নগর)
- The "সংরক্ষণ করুন" button → /home

### 7.3 Farmer home (`/home`) — THE MOST IMPORTANT SCREEN
- **Header:** greeting "শুভ সন্ধ্যা, করিম ভাই" (fictional name), a pond switcher dropdown showing the current pond, the language toggle, and today's date.
- **Big Risk Card** (colour depends on state, see section 9):
  - Label "আজ রাতের অক্সিজেন ঝুঁকি"
  - A large circular gauge or a big number, e.g. "৮২%", with the state word "বিপদ" and an icon
  - The riskiest window: "সবচেয়ে বিপদের সময়: রাত ২টা – ভোর ৫টা"
  - The last updated time: "আপডেট: সন্ধ্যা ৬:০০"
- **"কেন এই ঝুঁকি?" (Why)** — 3 to 4 reason chips with icons and a small impact bar each (this mimics the SHAP explanation):
  - ☁️ "সারাদিন মেঘলা — শ্যাওলা কম অক্সিজেন বানিয়েছে" (high)
  - 🟢 "পানি গাঢ় সবুজ — শ্যাওলা ঘন" (high)
  - 🍚 "আজ খাবার স্বাভাবিকের চেয়ে বেশি" (medium)
  - 🌡️ "রাতে গরম ও বাতাস কম" (low)
- **"এখন কী করবেন" (Actions) checklist** — tickable items, state only:
  - "আজ সন্ধ্যার খাবার বন্ধ রাখুন"
  - "রাত ১টা থেকে এরেটর/পাম্প চালু রাখুন"
  - "আজ সার বা চুন দেবেন না"
  - Small note under the list: "পরামর্শ মৎস্য অধিদপ্তরের গাইডলাইন অনুযায়ী" (the team will verify the sources)
- A **mini hourly chart preview** (sparkline) with a "বিস্তারিত দেখুন" link → timeline.
- A **"আজকের তথ্য দিন"** card if today's log is missing → /log.
- Below that, a **weather strip** (mock): the cloud %, temperature tonight, wind and sunlight hours, with icons.

### 7.4 Hourly timeline (`/home/timeline`)
- A Recharts **area chart** from 6 PM to 6 AM (13 hourly points) of "ঝুঁকি %".
  - Background bands: green 0–39, amber 40–69, red 70–100.
  - Highlight the peak window and use a tooltip in Bangla.
- Under the chart, an hourly list with time, risk %, a weather icon and a short note, e.g. "রাত ৩টা — ৮৮% — সবচেয়ে বিপজ্জনক".
- A secondary chart or toggle: "আনুমানিক অক্সিজেন প্রবণতা" shown only as a relative trend line (no mg/L numbers), with the caption "এটি পূর্বাভাস, মাপা মান নয়".

### 7.5 Daily log (`/log`)
Three cards:
1. **খাবার:** "আজ কত কেজি খাবার দিয়েছেন?" with a stepper in kg and the last 7 days as small bars.
2. **পানির ছবি:**
   - A camera button. After the user picks a photo, show the local preview, then a 1.5-second fake "বিশ্লেষণ হচ্ছে…" loader.
   - Then show the result: water colour class "গাঢ় সবুজ" with a colour swatch, and the statement "শ্যাওলার ঘনত্ব: বেশি".
   - Show the 5 colour classes as a legend: স্বচ্ছ, হালকা সবুজ, গাঢ় সবুজ, বাদামি, ফেনা/স্তর।
3. **সাদা প্লেট টেস্ট:**
   - A simple SVG illustration of a stick with a white plate going into water.
   - Steps:
     - "লাঠির মাথায় সাদা প্লেট বাঁধুন"
     - "আস্তে আস্তে পানিতে নামান"
     - "যে গভীরতায় প্লেট আর দেখা যায় না, সেটা লিখুন"
   - A slider from 0 to 100 cm. The live interpretation text changes with the value:
     - < 25 cm: "শ্যাওলা খুব ঘন — রাতে ঝুঁকি বেশি"
     - 25–45 cm: "স্বাভাবিক"
     - > 45 cm: "শ্যাওলা কম"
   - Mark these thresholds as illustrative in a code comment.

A "সংরক্ষণ করুন" button shows a toast "তথ্য সংরক্ষিত হয়েছে। সন্ধ্যা ৬টায় পূর্বাভাস পাবেন।"

### 7.6 Alerts (`/alerts`)
- **Simulated incoming call screen** (the showpiece for the video). A button "কল কেমন হবে দেখুন" opens a full-screen overlay that looks like an incoming phone call:
  - Caller "AquaPulse সতর্কতা", with a pulsing avatar and Accept/Decline buttons.
  - On accept, show the call script as live captions appearing line by line. The audio is optional; don't use TTS APIs.
  - The caption text:
    "আসসালামু আলাইকুম। AquaPulse থেকে বলছি। আজ সারাদিন মেঘলা ছিল, পানি গাঢ় সবুজ। আপনার দক্ষিণ পুকুরে রাত ২টা থেকে ভোর ৫টার মধ্যে অক্সিজেন কমার ঝুঁকি বেশি। আজ সন্ধ্যার খাবার বন্ধ রাখুন এবং রাত ১টা থেকে এরেটর বা পাম্প চালান। ধন্যবাদ।"
- **SMS preview card** showing the same message, shortened to fit one SMS.
- A label: "ফিচার ফোনেও কল ও SMS যাবে — ইন্টারনেট লাগবে না"
- **Alert history list** (mock, last 10 days): date, pond, state colour, and whether an action was taken (✓ / –).

### 7.7 Morning check-in (`/morning`)
- A friendly card: "সুপ্রভাত! গতরাতে দক্ষিণ পুকুরে কি মাছ ভোরে পানির উপরে ভেসে উঠেছিল বা খাবি খাচ্ছিল?"
- Three big buttons: "হ্যাঁ" / "না" / "নিশ্চিত না".
- After the farmer answers: "ধন্যবাদ! আপনার উত্তর AquaPulse-কে আরও নিখুঁত করবে।"
- Optional follow-up: "কাল রাতে কোন পরামর্শ মেনেছিলেন?" with checkboxes.

### 7.8 Dealer dashboard (`/dealer`, desktop layout)
For feed dealers and companies. Title "ডিলার ড্যাশবোর্ড — ত্রিশাল এলাকা".

- **KPI cards** (mock, label the section "ডেমো ডেটা"):
  - Ponds followed: ১২৮
  - Red tonight: ১৪
  - Amber tonight: ৩১
  - Farmers who took action yesterday: ৮৯%
- **Map panel:** a stylised SVG map (NOT a real map API). Use a simple abstract district outline with pond dots coloured by tonight's risk, and a legend. Hovering over a dot shows the pond name, the farmer (fictional) and the risk %.
- **Table:** pond, farmer, upazila, fish species, tonight's risk badge, last log date, and a "ফোন করুন" button (no action, show a toast).
- A filter by risk state, and a search box.

### 7.9 Ponds (`/ponds`)
- Cards for 3 mock ponds, each with a name, size, species and tonight's state badge.
- Tapping a card opens its details: the profile and a 14-day mini history of risk states (coloured squares).

### 7.10 How it works (`/about`, for judges)
- A clean visual pipeline drawn with Tailwind/SVG boxes and arrows:
  - **Inputs:** Weather forecast, White plate test + water photo, Fish & feed log, Pond info
  - → **"Oxygen budget model (based on established pond science)"**
  - → **"XGBoost correction + SHAP reasons"**
  - → **Outputs:** Tonight's risk, Bangla voice call + SMS, Dealer dashboard
  - A feedback arrow from **"Morning question"** back to the XGBoost box
- Short text under it: "No sensors. No LLM wrapper. Round 1 shows the design with mock data; the working model is built in the 10-day build phase."

## 8. Mock data (put it in `/data/mock.ts`)

Create typed mock data:

```ts
type RiskState = 'safe' | 'watch' | 'danger';

interface Pond {
  id: string;
  name_bn: string;
  name_en: string;
  areaDecimal: number;
  depthFt: number;
  species: string[];
  fishCount: number;
  avgWeightG: number;
  hasAerator: boolean;
  upazila: string;
}

interface HourPoint {
  time: string;        // e.g. '18:00'
  risk: number;        // 0–100
  cloud: number;       // %
  tempC: number;
  windKmh: number;
}

interface Forecast {
  pondId: string;
  state: RiskState;
  riskPct: number;
  peakWindow: string;
  reasons: { key: string; impact: 'high' | 'med' | 'low' }[];
  actions: string[];
  hours: HourPoint[];
}
```

- Use 3 ponds:
  - দক্ষিণ পুকুর (danger, 82%)
  - পূর্ব পুকুর (watch, 54%)
  - নতুন পুকুর (safe, 18%)
- Provide a realistic 13-hour curve for each pond, where risk rises after midnight and peaks around 3 AM for danger.
- Add 10 days of alert history, 7 days of feed logs, and about 20 dealer-dashboard ponds with fictional names and upazilas.

## 9. Demo mode (important for the video)

- A small floating button, shown only when the URL contains `?demo=1` (and also on `/home` in a tiny settings sheet), lets the presenter switch the home screen instantly between **Safe / Watch / Danger**.
- All colours, texts, reasons, actions and the chart change accordingly:
  - **Safe:** "আজ রাত নিরাপদ" and a short tip.
  - **Watch:** "সতর্ক থাকুন" with 1–2 actions.
  - **Danger:** the full red state described above.
- Make the transitions smooth.

## 10. Code quality

- Clean folder structure:
  - `app/` for routes
  - `components/` for components (`RiskCard`, `ReasonChip`, `ActionChecklist`, `RiskTimelineChart`, `BottomNav`, `PhoneFrame`, `IncomingCallOverlay`, `LangToggle`, `Toast`)
  - `lib/` for `i18n` and helpers
  - `data/` for mock data
- Fully typed, with no `any`, and no ESLint errors.
- Lighthouse on mobile: performance ≥ 90 and accessibility ≥ 95.
- Make it installable-looking as a PWA (manifest + icons) without a service worker that fetches anything.
- Ensure `npm run build` produces a static `out/` folder that deploys on Vercel with zero config.

## 11. Acceptance checklist (verify before finishing)

- [ ] Every route works and is reachable by clicking (no dead ends). The bottom nav works on mobile.
- [ ] The Bangla default and English toggle work everywhere, and Bangla digits show in Bangla mode.
- [ ] The home screen looks excellent at 390px width. On desktop the phone frame and the dealer dashboard are full width.
- [ ] Demo mode switches all three states.
- [ ] The incoming-call overlay works and the captions animate.
- [ ] The photo preview stays local, and the white-plate slider interpretation updates live.
- [ ] There are zero network requests except loading the site's own static assets and the Google Font. Check the browser Network tab.
- [ ] There is no backend, API route, database or ML code anywhere in the repo.
- [ ] README (with the AI tools/libraries section) and MIT LICENSE exist.
- [ ] `npm run build` succeeds.

Start by scaffolding the project and the design tokens. Then build `/home` first, since it is the most important screen, then the other screens. Show me the home screen before continuing to the rest.
