# AutoProduct-Hub

[Live demo](https://yangtianning937.github.io/AutoProduct-Hub/) · [简体中文](README.zh-CN.md) · [Product requirements](docs/PRD.md) · [Data sources](docs/SOURCES.md) · [Testing](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md)

An independent portfolio project for an overseas automotive product assistant role. It brings Australian EV specifications, competitor comparisons, English product briefs and a simulated feedback workflow into one bilingual workspace.

**Scope** — Three electric hatchbacks, eight variants and a historical 2023 Australian price sample. Prices are in AUD before on-road costs. The project has no affiliation with GWM, MG, BYD or any other manufacturer. Feedback, issue counts, requirements and progress are fictional demonstration data. No internal data or business results are claimed.

![Dashboard running in Chromium](docs/screenshots/dashboard.png)

## A three-minute product walkthrough

1. Open **Market analysis**. Set a budget of A$40,000, rank by range and select the BYD Dolphin Dynamic as the benchmark. The MG4 Excite 51 adds 10 km of rated range for A$100 more in this sample.
2. Open **Comparison** and switch on **Differences only**. Consider why a 360° camera could matter in a city parking brief. Check the original pricing and equipment links before using the figures.
3. In **Product docs**, revise an English selling point, inspect both versions and export the CSV.
4. Add fictional **Feedback**, reopen it and choose **Save & create requirement**. Set the priority and acceptance criteria, then move the item from backlog through development and review. Check the dashboard after completion.

![Three Australian variants in the comparison view](docs/screenshots/comparison.png)

## Features

| Area | What you can do |
| --- | --- |
| Dashboard | Inspect open issues, workload and delivery status, follow filtered links, export a summary |
| [Vehicles](docs/screenshots/vehicles.png) | Search, filter, add or edit a trim, inspect sources and equipment |
| [Comparison](docs/screenshots/comparison.png) | Compare 2–4 variants across specs, features, safety, cockpit and driver assistance |
| [Product docs](docs/screenshots/documents.png) | Maintain English briefs with selling points, revision history and CSV export |
| [Feedback](docs/screenshots/feedback.png) | Classify a demo issue, assign a role, set priority and trace a linked requirement |
| [Requirements](docs/screenshots/requirements.png) | Sort P0–P2, review stage history, move forward or reopen one step |
| [Market analysis](docs/screenshots/market.png) | Filter by budget and compare price, WLTP range and price per rated kilometre against a fixed sample |

[Mobile dashboard](docs/screenshots/dashboard-zh-mobile.png) · [Mobile comparison](docs/screenshots/comparison-zh-mobile.png)

## Run locally

Use Node.js 22.12+ (tested on 22.19.0), npm and Python 3.9+. Use `nvm use` if you have the version in `.nvmrc` installed.

```bash
npm ci
npm run dev
```

Open the address printed by Vite. Switch between English and Chinese with the globe control. English product copy and free text retain their original language.

```bash
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run preview
```

The local run passed 11 Vitest checks and 6 Chromium scenarios. The browser suite tests the production bundle under `/AutoProduct-Hub/`. See [test scope and screenshot reproduction](docs/TESTING.md).

## Implementation

- Vue 3, TypeScript, Pinia and Vue Router handle the UI and the local workspace. Vite builds a static site. Python validates the published dataset before the build.
- `src/data` holds public specifications, source links and a separate demo generator. `src/domain.ts` defines comparison, prioritisation, transitions and CSV handling. `src/views` and `src/components` contain the screens and editors.
- Changes stay in the current browser. The market benchmark uses the unedited reference sample. Settings → Reset demo removes local edits. There is no account system, cross-device sync or paid API. Do not enter personal data.
- The [architecture and data model](docs/ARCHITECTURE.md) include workflow diagrams. [Source notes](docs/SOURCES.md) explain conflicting specifications. Vehicle art uses [AI illustrations](docs/IMAGES.md). The screenshots are real browser captures. [Third-party notices](public/THIRD_PARTY_NOTICES.txt) cover bundled assets and libraries.

## Publishing

The site is published from the `gh-pages` branch. The [deployment checklist](docs/DEPLOYMENT.md) covers testing and manual releases.
