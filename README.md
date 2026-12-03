# SEVAPATH – Citizen Service Pathfinder

> **One Platform. Every Citizen. The Right Way to Apply.**

---

## 1. Project Overview

**SEVAPATH** is a privacy-first, deterministic web application designed to help Indian citizens prepare accurately before applying for essential government services. Rather than guessing which documents apply to a specific state, district, age bracket, or applicant category, citizens maintain one reusable profile and document readiness vault, answer dynamic service-specific questions, detect potential submission mistakes early, and follow a personalized step-by-step roadmap to official government portals.

SEVAPATH covers **all 28 Indian States and 8 Union Territories** in its jurisdiction selector, with verified demonstration coverage for **Himachal Pradesh (all 12 districts)**, mapped state portal rules for **Punjab (23 districts)**, **Haryana (22 districts)**, and **Delhi (NCT) (11 districts)**, and transparent *"Coverage Coming Soon – Requirements are being verified."* notices for remaining states and Union Territories on state-specific workflows.

---

## 2. Problem Statement

Citizens applying for routine government certificates and identity services often face avoidable delays, repeated visits to facilitation centres, or application rejections caused by:

- Scattered, hard-to-parse requirements spread across different State and Central government portals.
- Repeating the same personal and residential biodata across every separate service workflow.
- Submitting applications with missing supporting proofs, expired documents, or small name/date-of-birth mismatches across IDs (such as `"Rahul S."` vs `"Rahul Sharma"`).
- Applying under the wrong category or workflow (for example, submitting a fresh PAN request when a PAN already exists, overlooking age-class thresholds for Driving Licences, or applying OBC income criteria to SC/ST Caste Certificates).
- Unclear separation between official government/portal fees and optional facilitation centre charges.

---

## 3. Proposed Solution

SEVAPATH acts as a structured pre-application preparation assistant before a citizen ever visits an official portal:

1. **Maintain Biodata Once:** Store personal, residential, and occupation details in **My Profile** and reuse them automatically to pre-fill service questionnaires.
2. **Track Readiness Without Storing Sensitive IDs:** Confirm document availability and expiry dates in **My Documents** without entering Aadhaar, PAN, Passport, or bank account numbers.
3. **Adapt Rules to Location & Sub-Type:** Adjust requirements, issuing authorities, and warnings based on the selected State, District, service sub-type, and conditional answers.
4. **Catch Mistakes Early:** Run the deterministic **Early Mistake Finder** (`Application Health Check`) to flag missing mandatory proofs, expired documents, age/prerequisite conflicts, and name/PIN mismatches before official submission.
5. **Follow a Guided Roadmap:** Generate a personalized **Results Dashboard**, **Document Checklist**, **Warning Centre**, **Application Roadmap**, and **Printable Summary** with direct links to official government portals.

---

## 4. Target Users

- **First-Time & General Citizens:** Individuals applying for Income Certificates, Caste Certificates, PAN Cards, Driving Licences, or Passports who want clear document preparation steps before visiting e-Mitra / Lok Mitra Kendra / Sewa Kendra / official portals.
- **Students & Scholarship Applicants:** Students checking family income, domicile, or category prerequisites for academic admissions and concessions.
- **Parents & Guardians:** Applicants preparing documentation on behalf of minors (e.g., Minor PAN, Minor Passport, or age 16–17 gearless two-wheeler Driving Licence workflows).
- **Citizen Facilitation Operators & Volunteers:** Helpers assisting citizens in checking readiness and missing documents prior to portal filing.

---

## 5. Supported Government Services

SEVAPATH currently supports detailed workflows for **five core Indian citizen services**:

| # | Service | Category | Supported Variants & Scope | Official Reference Portal(s) |
|---|---|---|---|---|
| 1 | **Income Certificate** | State & District Revenue | General household income, education/concession, welfare verification across HP, Punjab, Haryana (with PPP note), and Delhi | [HimSeva](https://himseva.hp.gov.in/), [e-Sewa Punjab](https://esewa.punjab.gov.in/), [Antyodaya-Saral](https://saralharyana.gov.in/), [e-District Delhi](https://edistrict.delhigovt.nic.in/) |
| 2 | **Caste Certificate** | State & District Revenue | Separate rule paths for **SC**, **ST**, and **OBC / BC** (Non-Creamy Layer income rules isolated strictly to OBC/BC) | State portals listed above |
| 3 | **PAN Card** | Central Tax Service | Fresh PAN (Form 49A), Correction/Changes, Reprint, and eligible Aadhaar-OTP **Instant e-PAN** with duplicate PAN (Sec. 272B) safeguards | [Income Tax e-Filing](https://www.incometax.gov.in/) |
| 4 | **Driving Licence** | Central & State Transport | Learner Licence (LL), Permanent DL, Renewal, Duplicate DL; vehicle-class age checks (`16+`, `18+`, `20+`) and conditional Form 1A (`40+` / Transport) | [Parivahan Sarathi](https://sarathi.parivahan.gov.in/), [HP Transport](https://himachal.nic.in/transport/) |
| 5 | **Passport** | Central Consular Service | Fresh vs Re-issue, Adult vs Minor (Annexures), Normal vs Tatkaal, Class 10th Non-ECR check, and RPO Shimla / PSK / POPSK context | [Passport Seva](https://www.passportindia.gov.in/) |

---

## 6. Main Features

- **Login, Registration & Demo Mode (`#/auth`):** Supports local citizen login (`Email or Username` + `Password` with show/hide toggle), new citizen registration with input validation, and one-click access to three isolated fictional demo profiles.
- **Citizen Dashboard (`#/my-applications`):** Shows profile completeness %, available/missing document counts, active issues to review, recent activity, and saved application cards with direct **`Resume Application`**, **`View Results`**, **`Check Path Again`**, **`View Documents`**, **`View Roadmap`**, **`Print`**, and **`Delete`** controls.
- **Citizen Profile & Biodata (`#/profile`):** Collects basic, residential, and occupation details with automatic age calculation from date of birth, privacy pattern checks blocking Aadhaar/PAN/Passport numbers, and live completeness tracking.
- **All-India State & District Selection (`#/state`, `#/district`):** Searchable list of 28 States & 8 UTs with real district data for Himachal Pradesh (12), Punjab (23), Haryana (22), and Delhi (11), plus honest *"Coverage Coming Soon"* guards for remaining regions.
- **Explore Services & Service Details (`#/explore`, `#/service`):** Estimated readiness scores per service, issuing authority details, separated government fee vs facilitation charge transparency, and verified official portal links.
- **Smart Questionnaire & Answer Review (`#/questionnaire`, `#/review`):** Dynamic questions auto-filled from Profile and Document Vault data, conditional follow-up panels, *"Save & Resume Later"* drafts, and answer review with `Attention needed` badges.
- **My Documents Vault (`#/documents`):** Categorized readiness tracker (`Identity`, `Address`, `Date of Birth`, `Income`, `Caste`, `Other`) supporting status tracking, expiry checks, optional consistency metadata, and consent-gated in-memory file previews (never saved to `localStorage`).
- **Early Mistake Finder & AI Early Warning (`#/mistake-finder`):** Pre-submission audit checking missing mandatory proofs, expired documents, profile-vs-document spelling/PIN variations (`"Potential mismatch detected"`), age/prerequisite rules, and prioritized `CRITICAL`/`HIGH`/`MEDIUM`/`LOW`/`CLEAR` warnings backed by `/api/ai/early-warning` and instant `Recheck Application`.
- **AI Citizen Advisor (`#/ai-assistant`, `#/ai-advisor`):** Server-side Gemini AI advisor (`/api/ai/advisor`) grounded strictly in SEVAPATH's Shared Government Requirements Knowledge Base (`src/data/knowledgeBase.ts`), recommending eligible services, required/conditional documents, official portal links, and direct **`Open Service in SEVAPATH`** transitions.
- **Results, Checklist, Warnings, Roadmap & Print Sheet (`#/results`, `#/checklist`, `#/warnings`, `#/roadmap`, `#/print`):** Synced document checklist filters, 5-section categorized Warning Centre, interactive step-by-step Application Roadmap, and print-formatted A4 Citizen Summary Sheet.

---

## 7. Technology Stack

| Layer | Technology | Notes |
|---|---|---|
| **Frontend Framework** | React `19.0.1` + TypeScript (`~7.0.2` in workspace) | Functional components, custom React Context + URL hash routing |
| **Backend & AI Integration** | Node.js + Express (`server.ts`) + `@google/genai` (`^3.7.0`) | Serves Vite middleware in dev (`tsx server.ts`) and `/api/ai/*` endpoints (`gemini-4-hydrogen`) using server-side `MY_GEMINI_API_KEY` |
| **Build Tooling** | Vite `8.3.0` + `@vitejs/plugin-react` | Dev server on port `3000` & production bundling to `dist/` |
| **Styling System** | Tailwind CSS `4.3.3` (`@tailwindcss/vite`) | Custom `@theme` civic palette tokens, utility cards/buttons, `@media print` A4 rules |
| **Icons** | `lucide-react` `0.546.0` | Crisp UI iconography across navigation, forms, and status cards |
| **State & Persistence** | Browser `localStorage` (`sevapath_workspace_v3`) | Multi-account isolated citizen workspaces without external database dependency |
| **Reference Mockups** | Static HTML previews (`design/`) | 14 exported Stitch design blueprints linked cleanly for preview |

---

## 8. Application Workflow

```text
Login / Registration / Demo Account (#/auth)
   │
   ▼
Citizen Dashboard (#/my-applications)
   │
   ├──► My Profile (#/profile) ──► State Selection (#/state) ──► District Selection (#/district)
   │                                                                   │
   │                                                                   ▼
   └──► Start New Application ──────────────────────────► Explore Services (#/explore)
                                                                       │
                                                                       ▼
                                                            Service Details (#/service)
                                                                       │
                                                                       ▼
                                                          Smart Questionnaire (#/questionnaire)
                                                                       │
                                                                       ▼
                                                            Answer Review (#/review)
                                                                       │
                                                                       ▼
                                                            My Documents (#/documents)
                                                                       │
                                                                       ▼
                                                       Early Mistake Finder (#/mistake-finder)
                                                                       │
                                                                       ▼
                                                   Personalized Results Dashboard (#/results)
                                                      ├── Document Checklist (#/checklist)
                                                      ├── Warning Centre (#/warnings)
                                                      ├── Application Roadmap (#/roadmap)
                                                      ├── Printable Summary (#/print)
                                                      ├── Check Path Again ──► (#/mistake-finder)
                                                      └── Start New Application ──► (#/state)
```

---

## 9. Screenshots & Design Reference

Static HTML visual blueprints from Stitch for the 14 core screens are included directly in [`design/`](./design/) (`Homepage.html`, `Explore_Services.html`, `State_Selection.html`, `District_Selection.html`, `Service_Details.html`, `Smart_Questionnaire.html`, `Answer_Review.html`, `Document_Checklist.html`, `Personalized_Results_Dashboard.html`, `Warning_Centre.html`, `Application_Roadmap.html`, `My_Application_Dashboard.html`, `Printable_Summary.html`, and `How_It_Works_and_About.html`).

> **Submission Screenshot Gallery:** Captured runtime PNG screenshots of the React application can be placed in `docs/screenshots/` before final deck export if desired:
> - `01-login-and-demo-accounts.png` — Auth Entry & Demo Citizen Selection (`#/auth`)
> - `02-citizen-dashboard.png` — Citizen Dashboard (`#/my-applications`)
> - `03-early-mistake-finder.png` — Early Mistake Finder (`#/mistake-finder`)
> - `04-results-and-roadmap.png` — Readiness Results & Application Roadmap (`#/results`, `#/roadmap`)

---

## 10. Installation Instructions

### Prerequisites
- **Node.js** (v18+ or v22+ recommended)
- **npm** (bundled with Node.js)

### Steps
1. Clone or extract the repository and move into the project root directory.
2. Install project dependencies:
   ```bash
   npm install
   ```
   > **Note:** The repository includes `bun.lock`. If `npm install` reports an `ERESOLVE` conflict between `vite@8.4.1` (`peerOptional esbuild`) and `esbuild@^0.25.0`, run `npm install --legacy-peer-deps` (or `bun install`).
3. Configure `MY_GEMINI_API_KEY` in Settings > Secrets (or local `.env`, never committed) to enable live server-side Gemini calls for **AI Citizen Advisor** (`/api/ai/advisor`) and **AI Early Warning** (`/api/ai/early-warning`). Without a key, deterministic Early Mistake Finder checks, checklists, roadmaps, and Knowledge Base lookups continue to work, while AI panels display a clear unconfigured status notice.

---

## 11. Local Development Instructions

Start the development server on port `3000`:

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Verification & Build Scripts

```bash
npm run lint     # Runs TypeScript type-checking (tsc --noEmit)
npm run build    # Builds the production bundle into dist/
npm run preview  # Previews the built production bundle locally
```

### VS Code Support
- Preconfigured launch profiles in [`.vscode/launch.json`](./.vscode/launch.json) allow pressing **`F5`** in VS Code to start the Vite dev server and open Chrome or Edge automatically.
- To preview the static HTML design mockups via the VS Code **Live Server** extension, open `design/Homepage.html` and select **Go Live**.

---

## 12. Demo Account Instructions

SEVAPATH includes **three pre-configured fictional citizen workspaces** for immediate demonstration. You can either click **`Continue as <Name>`** directly on the `#/auth` entry screen or sign in via the **Login** tab using the verified local credentials below:

| Demo Citizen | Email | Username | Password | State & District | Sample Pre-Loaded Case |
|---|---|---|---|---|---|
| **Rahul Sharma** | `rahul.sharma@sevapath.demo` | `rahul` | `demo123` | Himachal Pradesh · Shimla | Income Certificate (includes `"Rahul S."` Ration Card name variation & missing affidavit check) |
| **Aman Kumar** | `aman.kumar@sevapath.demo` | `aman` | `demo123` | Himachal Pradesh · Kangra | Caste Certificate - SC (includes Parivar Register check) |
| **Simran Verma** | `simran.verma@sevapath.demo` | `simran` | `demo123` | Himachal Pradesh · Mandi | Passport - Fresh Adult Normal (RPO Shimla jurisdiction) |

You can also create your own local citizen account via the **Create Account** tab; all workspaces remain strictly isolated in browser `localStorage` (`sevapath_workspace_v3`).

---

## 13. Project Architecture Overview

```text
sevapath/
├── .env.example                 # Environment variable template (no real secrets)
├── .gitignore                   # Excludes node_modules/, dist/, build/, .env*
├── .vscode/                     # VS Code Chrome/Edge launch tasks & settings
├── index.html                   # App HTML entry point, fonts & inline SVG favicon
├── metadata.json                # Applet metadata & capability declarations
├── package.json                 # Dependencies & npm scripts (dev, start, build, lint, preview)
├── server.ts                    # Express server + Vite middleware + /api/ai/* routes
├── server/
│   └── geminiService.ts         # Server-side @google/genai integration grounded in knowledgeBase
├── vite.config.ts               # Vite + React + Tailwind v4 + asset copy config
├── tsconfig.json                # TypeScript compiler configuration
├── README.md                    # Main repository overview & setup guide
├── design/                      # 14 original Stitch HTML mockups + prompt.txt
├── docs/                        # Organized project audits, test reports & data sources
│   ├── AI_CITIZEN_ADVISOR_REPORT.md
│   ├── AI_EARLY_WARNING_REPORT.md
│   ├── PROJECT_AUDIT.md
│   ├── PROJECT_FUNCTIONALITY_AUDIT.md
│   ├── PAGE_NAVIGATION_AUDIT.md
│   ├── BUG_FIX_REPORT.md
│   ├── AUTHENTICATION_AND_NAVIGATION_FIX_REPORT.md
│   ├── UI_UX_IMPROVEMENT_REPORT.md
│   ├── PROFILE_AND_MISTAKE_FINDER_TEST_REPORT.md
│   ├── TEST_REPORT.md
│   ├── END_TO_END_TEST_REPORT.md
│   ├── SERVICE_DATA_SOURCES.md
│   ├── REMAINING_ISSUES.md
│   └── REPOSITORY_CLEANUP_REPORT.md
└── src/
    ├── App.tsx                  # Hash router switch & workspace auth guards
    ├── main.tsx                 # React DOM bootstrap
    ├── index.css                # Tailwind v4 tokens, .sp-card/.sp-btn-* & print styles
    ├── types.ts                 # Shared TypeScript interfaces & RoutePage unions
    ├── context/
    │   └── SevaPathContext.tsx  # Multi-account store, localStorage persistence & actions
    ├── data/
    │   ├── demoAccountsData.ts  # 3 fictional demo accounts & vault template
    │   ├── knowledgeBase.ts     # Shared Government Requirements Knowledge Base
    │   ├── sevapathData.ts      # Service definitions, checklists, warnings & roadmaps
    │   └── stateRulesData.ts    # District lists & state rules (HP, Punjab, Haryana, Delhi)
    ├── services/
    │   ├── authService.ts       # Browser-local prototype digest & registration validation
    │   ├── documentService.ts   # Document expiry, summaries & metadata sanitization
    │   ├── mistakeFinderService.ts # Deterministic Early Mistake Finder + priority rules
    │   ├── profileService.ts    # Age calculation, completeness % & PII regex guards
    │   ├── questionnaireService.ts # Profile/vault-aware dynamic questionnaire builder
    │   ├── rulesEngine.ts       # Service readiness estimation helpers
    │   └── ai/
    │       └── aiService.ts     # Client wrapper for /api/ai/advisor & /api/ai/early-warning
    ├── components/
    │   ├── Layout.tsx           # Header navigation, account dropdown & mobile drawer
    │   ├── ApplicationStepper.tsx # 7-step application progress bar
    │   ├── CitizenAuthGate.tsx  # Login, Create Account & Demo Account cards UI
    │   ├── documents/           # DocumentVault, DocumentSelector, DocumentUpload, badges
    │   ├── mistakeFinder/       # MistakeFinderDashboard, IssueCard, checks
    │   └── profile/             # CitizenProfileForm, ProfileSummary, ProfileCompletionCard
    └── pages/                   # 19 route-backed React page components
```

### Project Documentation Index (`docs/`)
- **AI Feature Reports:** [`AI_CITIZEN_ADVISOR_REPORT.md`](./docs/AI_CITIZEN_ADVISOR_REPORT.md) · [`AI_EARLY_WARNING_REPORT.md`](./docs/AI_EARLY_WARNING_REPORT.md)
- **Audits & Reviews:** [`PROJECT_AUDIT.md`](./docs/PROJECT_AUDIT.md) · [`PROJECT_FUNCTIONALITY_AUDIT.md`](./docs/PROJECT_FUNCTIONALITY_AUDIT.md) · [`PAGE_NAVIGATION_AUDIT.md`](./docs/PAGE_NAVIGATION_AUDIT.md)
- **Fix & UI Reports:** [`BUG_FIX_REPORT.md`](./docs/BUG_FIX_REPORT.md) · [`AUTHENTICATION_AND_NAVIGATION_FIX_REPORT.md`](./docs/AUTHENTICATION_AND_NAVIGATION_FIX_REPORT.md) · [`UI_UX_IMPROVEMENT_REPORT.md`](./docs/UI_UX_IMPROVEMENT_REPORT.md) · [`REPOSITORY_CLEANUP_REPORT.md`](./docs/REPOSITORY_CLEANUP_REPORT.md)
- **Verification & Test Reports:** [`TEST_REPORT.md`](./docs/TEST_REPORT.md) · [`PROFILE_AND_MISTAKE_FINDER_TEST_REPORT.md`](./docs/PROFILE_AND_MISTAKE_FINDER_TEST_REPORT.md) · [`END_TO_END_TEST_REPORT.md`](./docs/END_TO_END_TEST_REPORT.md)
- **Data Governance & Known Boundaries:** [`SERVICE_DATA_SOURCES.md`](./docs/SERVICE_DATA_SOURCES.md) · [`REMAINING_ISSUES.md`](./docs/REMAINING_ISSUES.md)

---

## 14. Future Scope

- Expanding verified state-level revenue and district workflows beyond Himachal Pradesh, Punjab, Haryana, and Delhi (NCT) to the remaining States and Union Territories.
- Enabling optional consent-gated AI Document OCR and multilingual assistant guidance via `src/services/ai/aiService.ts` once backed by a secure server-side API workflow.
- Adding backend user authentication and encrypted cloud persistence if transitioning from a browser-local hackathon prototype to a multi-device deployment.
- Live portal fee schedule synchronization and optional appointment-slot guidance.

---

## 15. Limitations

- **Browser-Local Persistence Only:** Citizen accounts, credentials (deterministic prototype digests), biodata, document statuses, and saved applications are stored locally in browser `localStorage`. Clearing browser storage resets accounts back to the three seeded demo profiles. Authentication is intended strictly for hackathon demonstration, not production security.
- **Self-Reported Document Readiness:** SEVAPATH does not connect to DigiLocker, UIDAI, Income Tax, Sarathi, HimSeva, or Passport Seva APIs; document readiness and temporary memory-only previews reflect citizen self-confirmation rather than official verification.
- **Partial State-Level Coverage:** State-specific Income and Caste workflows and district lists are mapped for Himachal Pradesh, Punjab, Haryana, and Delhi (NCT); the remaining 24 States and 8 UTs display *"Coverage Coming Soon – Requirements are being verified."*
- **Dynamic Official Fees & Timelines:** Portal fees and facilitation charges are intentionally marked to be confirmed on the respective official portal rather than hardcoded as fixed guarantees.
- **AI Advisory Key Requirement:** Server-side Gemini endpoints (`/api/ai/advisor` and `/api/ai/early-warning`) require `MY_GEMINI_API_KEY` configured in the server environment; client-side raw document OCR (`ENABLE_AI_DOCUMENT_ASSISTANT`) remains disabled by default to protect citizen privacy.

---

## 16. Disclaimer

**SEVAPATH provides application preparation guidance only.** It is an independent student/hackathon prototype and is **not** affiliated with, endorsed by, or integrated with any Central or State Government ministry, revenue department, RTO, or Passport Seva office. SEVAPATH **does not** submit government applications, process official fees, verify identity records against official databases, issue government certificates, or guarantee approval. Final eligibility, document acceptance, fees, timelines, and approvals are determined solely by the relevant official government authority. Always confirm current rules and submit applications directly through official `.gov.in` / `.nic.in` portals.
