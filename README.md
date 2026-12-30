# AutoProduct-Hub

**[Live demo](https://yangtianning937.github.io/AutoProduct-Hub/#/)** · **[One-page product brief (PDF)](docs/AU-EV-Brief.pdf)** · [简体中文](README.zh-CN.md)

I built this bilingual workspace to compare eight Australian EV variants, write English product briefs and track product decisions from feedback to acceptance criteria.

**Try it without signing in.** [Compare three entry-level EVs](https://yangtianning937.github.io/AutoProduct-Hub/?case=city#/comparison?ids=AU02,AU01,AU03) or [check two MG4 trims](https://yangtianning937.github.io/AutoProduct-Hub/?case=mg4#/comparison?ids=AU04,AU05). Changes stay in your browser.

[![Open the live dashboard](docs/screenshots/dashboard.png)](https://yangtianning937.github.io/AutoProduct-Hub/#/)

## Which EV would you feature for city parking?

Three variants fall under A$40,000 in the [2023 Australian sample](docs/SOURCES.md). Prices exclude on-road costs. WLTP range is measured on a standard test cycle.

| Variant | AUD | WLTP |
| --- | ---: | ---: |
| BYD Dolphin Dynamic | $38,890 | 340 km |
| MG4 Excite 51 | $38,990 | 350 km |
| GWM Ora Standard Range | $39,990 | 310 km |

**My pick for this brief is the Dolphin Dynamic.** It has the lowest list price and includes a 360° camera and blind spot monitoring. The Ora has both features and 56 kW more motor power for an extra A$1,100. The MG4 leads on rated range by 10 km over the Dolphin but lacks both features as standard.

> Parking in a tight spot? The Dolphin Dynamic’s standard 360° camera gives you a view around the car as you manoeuvre.

This is sample copy. The [one-page brief](docs/AU-EV-Brief.pdf) explains how I would test the message. You can [change the budget](https://yangtianning937.github.io/AutoProduct-Hub/#/market) or [save a new English draft and export its revisions](https://yangtianning937.github.io/AutoProduct-Hub/#/documents).

## How would you handle a charging complaint?

In [Feedback](https://yangtianning937.github.io/AutoProduct-Hub/#/feedback), search for **FB-102**. A fictional driver cannot tell whether charging has started or is waiting for a timer.

1. **Check for overlap.** Search [Requirements](https://yangtianning937.github.io/AutoProduct-Hub/#/requirements) for **RQ-101**. It already covers charging indicators. These two records are separate in the demo.
2. **Clarify acceptance.** For each of three states (charging, scheduled and stopped), check that the icon and label remain distinguishable in greyscale in both English and Chinese.
3. **Trace an existing link.** Open **FB-109** and follow **RQ-102** to inspect its owner, acceptance criteria and status history.

This independent project uses public specifications and simulated workflow data. It has no manufacturer affiliation and does not connect to a vehicle.

## How I checked the data

- [MG4 Excite 64 vs Essence 64](https://yangtianning937.github.io/AutoProduct-Hub/?case=mg4#/comparison?ids=AU04,AU05) shows why I keep a separate record for each trim. Both have a 64 kWh battery, but their rated ranges differ by 15 km.
- The Ora Standard Range appeared with both 310 and 320 km in one review. I used 310 km from the Australian brochure and [documented the discrepancy](docs/SOURCES.md).

## Project resources

[Product requirements](docs/PRD.md) · [Architecture and data model](docs/ARCHITECTURE.md) · [Testing](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md)

<details>
<summary>Explore all seven screens and mobile screenshots</summary>

| Area | What you can do |
| --- | --- |
| [Dashboard](docs/screenshots/dashboard.png) | Inspect open issues, workload and delivery status, follow filtered links, export a summary |
| [Vehicles](docs/screenshots/vehicles.png) | Search, filter, add or edit a trim, inspect sources and equipment |
| [Comparison](docs/screenshots/comparison.png) | Compare 2–4 variants across specs, features, safety, cockpit and driver assistance |
| [Product docs](docs/screenshots/documents.png) | Maintain English briefs with selling points, revision history and CSV export |
| [Feedback](docs/screenshots/feedback.png) | Classify a demo issue, assign a role, set priority and trace a linked requirement |
| [Requirements](docs/screenshots/requirements.png) | Sort P0–P2, review stage history, move forward or reopen one step |
| [Market analysis](docs/screenshots/market.png) | Filter by budget and compare price, WLTP range and price per rated kilometre against a fixed sample |

[Mobile dashboard](docs/screenshots/dashboard-zh-mobile.png) · [Mobile comparison](docs/screenshots/comparison-zh-mobile.png)

[![Comparison](docs/screenshots/comparison.png)](https://yangtianning937.github.io/AutoProduct-Hub/#/comparison)

</details>

<details>
<summary>Local setup, tests and implementation</summary>

### Run locally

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

### Implementation

- Vue 3, TypeScript, Pinia and Vue Router handle the UI and the local workspace. Vite builds a static site. Python validates the published dataset before the build.
- `src/data` holds public specifications, source links and a separate demo generator. `src/domain.ts` defines comparison, prioritisation, transitions and CSV handling. `src/views` and `src/components` contain the screens and editors.
- Changes stay in the current browser. The market benchmark uses the unedited reference sample. Settings → Reset demo removes local edits. There is no account system, cross-device sync or paid API. Do not enter personal data.
- The [architecture and data model](docs/ARCHITECTURE.md) include workflow diagrams. [Source notes](docs/SOURCES.md) explain conflicting specifications. Vehicle art uses [AI illustrations](docs/IMAGES.md). The screenshots are real browser captures. [Third-party notices](public/THIRD_PARTY_NOTICES.txt) cover bundled assets and libraries.

### Publishing

The site is published from the `gh-pages` branch. The [deployment checklist](docs/DEPLOYMENT.md) covers testing and manual releases.

</details>
