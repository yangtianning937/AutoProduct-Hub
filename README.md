# AutoProduct-Hub

[Live demo](https://yangtianning937.github.io/AutoProduct-Hub/) · [简体中文](README.zh-CN.md) · [Product requirements](docs/PRD.md) · [Data sources](docs/SOURCES.md) · [Testing](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md)

**A bilingual product management workspace for the Australian EV market.** Compare variants, check the evidence behind a selling point and turn simulated feedback into a requirement with acceptance criteria.

[Compare three EVs](https://yangtianning937.github.io/AutoProduct-Hub/#/comparison?ids=AU01,AU02,AU03) · [Explore pricing](https://yangtianning937.github.io/AutoProduct-Hub/#/market) · [Read the English product briefs](https://yangtianning937.github.io/AutoProduct-Hub/#/documents)

[![Open the live dashboard](docs/screenshots/dashboard.png)](https://yangtianning937.github.io/AutoProduct-Hub/#/)

## Why compare individual variants?

A model name alone can lead to a misleading product brief. In the Australian MG4 sample, the Excite 64 and Essence 64 share a 64 kWh battery, but their rated ranges and standard equipment differ. Each brief, feedback item and requirement in AutoProduct-Hub refers to a specific variant.

| Product task | How the project handles it |
| --- | --- |
| Check the market data | The [source notes](docs/SOURCES.md) explain why the Ora Standard Range uses the Australian brochure’s 310 km figure when an early review also reported 320 km. |
| Explore a price change | Local edits appear in the comparison view. The market analysis keeps the original eight variants as a fixed benchmark. |
| Keep a record of decisions | Product briefs retain earlier revisions. Linked requirements carry the feedback ID and a history of status changes. |

**Data scope** · Independent portfolio project using public Australian specifications and 2023 list prices before on-road costs. All feedback and workflow metrics are fictional. The project has no manufacturer affiliation or access to internal company data.

## Two product decisions to explore

### 1. Which features belong in a city driving brief?

With a budget of **A$40,000 before on-road costs**, three variants qualify in the [historical sample](docs/SOURCES.md). WLTP is a standard test cycle for rated driving range.

| Australian variant | List price | WLTP range | 360° camera | Blind spot monitoring |
| --- | ---: | ---: | --- | --- |
| BYD Dolphin Dynamic | A$38,890 | 340 km | Standard | Standard |
| MG4 Excite 51 | A$38,990 | 350 km | Not standard | Not standard |
| GWM Ora Standard Range | A$39,990 | 310 km | Standard | Standard |

The MG4 offers 10 km more rated range than the Dolphin for A$100 more. For a brief about parking in tight spaces, I would lead with the Dolphin’s camera and keep the range difference in the specification table. This is an editorial choice to test with drivers.

> **Sample product copy**<br>
> Parking in a tight spot? The Dolphin Dynamic’s standard 360° camera gives you a view around the car as you manoeuvre.

[Open the comparison](https://yangtianning937.github.io/AutoProduct-Hub/#/comparison?ids=AU01,AU02,AU03) and select **Differences only**. Then open [Product docs](https://yangtianning937.github.io/AutoProduct-Hub/#/documents), save a revision and export the version history as CSV.

### 2. How would you make a charging issue testable?

Open [Feedback](https://yangtianning937.github.io/AutoProduct-Hub/#/feedback) and search for **FB-102**, a fictional report about a driver who cannot tell whether charging has started or is waiting for a timer. Choose **Save & create requirement** to draft a linked item.

| Field | Example for the new requirement |
| --- | --- |
| User need | Tell whether the car is charging, scheduled to charge or stopped. |
| Proposed change | Pair each state with a distinct icon and a short label in English and Chinese. |
| Acceptance check | Switch between all three simulated states in both languages. Each state must remain identifiable in greyscale. |

Move the item through [Requirements](https://yangtianning937.github.io/AutoProduct-Hub/#/requirements) and check the [dashboard](https://yangtianning937.github.io/AutoProduct-Hub/#/). The demo tracks the proposed change. It does not connect to a vehicle.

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
