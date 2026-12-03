# SevaPath — Complete Project Audit

**Audit Date:** 2026-12-02  
**Project Scope:** React + TypeScript + Vite Citizen Service Pathfinder (`src/` and `design/`)  
**Audit Objective:** Pre-modification technical, architectural, UX, state-management, and government-data verification audit across all 14 implemented application screens, centralized data rules, and browser persistence.

---

## 1. Existing Features

- **14 Implemented Application Screens** (`src/pages/`), derived from the 14 Stitch HTML blueprints in `design/`:
  1. `HomePage.tsx` — Hero landing page, 5-service preview cards, Himachal Pradesh demo card, and 4-step workflow overview.
  2. `ExploreServicesPage.tsx` — Filterable directory (`All`, `State & District`, `Central & National`) with active location banner.
  3. `StateSelectionPage.tsx` — Searchable selector listing 28 Indian States and 8 Union Territories with Himachal Pradesh featured.
  4. `DistrictSelectionPage.tsx` — District selector with jurisdiction preview panel (Tehsil/Revenue office, RTO, Passport centre).
  5. `ServiceDetailsPage.tsx` — Service switcher tabs, issuing authority, timeline, fee summary, and key requirements list.
  6. `SmartQuestionnairePage.tsx` — Step-by-step interactive questionnaire with conditional follow-up panels and "Save & resume later".
  7. `AnswerReviewPage.tsx` — Confirmation review of selected location, service, and questionnaire answers with direct Edit shortcuts.
  8. `ResultsDashboardPage.tsx` — Personalized path summary metrics (documents, fee, processing time, alerts) and 3 action hubs.
  9. `DocumentChecklistPage.tsx` — Interactive readiness checklist with completion counter and pending/completed badges.
  10. `WarningCentrePage.tsx` — Risk alert breakdown categorized by `high`, `caution`, and `tip` severity with mitigation tips.
  11. `ApplicationRoadmapPage.tsx` — 4-step sequential timeline tailored to the selected service.
  12. `MyApplicationDashboardPage.tsx` — LocalStorage workspace displaying saved ready paths and in-progress drafts with resume, print, and delete actions.
  13. `PrintableSummaryPage.tsx` — Print-optimized A4 summary sheet with `.no-print` media rules in `src/index.css`.
  14. `HowItWorksPage.tsx` — Architecture, privacy-first positioning, and workflow explanation.
- **Shared Chrome & Routing (`src/components/Layout.tsx`, `src/App.tsx`)**:
  - Sticky top header with brand mark, primary navigation (`Home`, `Explore services`, `How it works`), contextual `My application` / `New application` button, responsive mobile drawer, and shared footer.
  - Hash-based routing (`#/home`, `#/explore`, `#/state`, `#/district`, `#/service`, `#/questionnaire`, `#/review`, `#/results`, `#/checklist`, `#/warnings`, `#/roadmap`, `#/my-applications`, `#/print`, `#/how-it-works`).
- **Centralized Domain Logic & State (`src/data/sevapathData.ts`, `src/context/SevaPathContext.tsx`, `src/types.ts`)**:
  - Typed models for regions, districts, services, questionnaire steps, checklists, warnings, roadmap steps, and saved applications.
  - LocalStorage persistence under key `sevapath_workspace_v1`.

---

## 2. Working Functionality

- Hash routing navigates cleanly across all 14 screens, synchronizes with browser `hashchange`, and scrolls to top on transition.
- Tailwind v4 `@theme` design tokens in `src/index.css` preserve the Stitch color palette, typography hierarchy, and `@media print` styling.
- Searching/filtering states on `StateSelectionPage.tsx` and districts on `DistrictSelectionPage.tsx` works smoothly.
- Switching service categories on `ExploreServicesPage.tsx` and service tabs on `ServiceDetailsPage.tsx` updates active views.
- Navigating backward/forward in `SmartQuestionnairePage.tsx`, answering conditional follow-ups, editing answers from `AnswerReviewPage.tsx`, toggling checklist items on `DocumentChecklistPage.tsx`, and invoking `window.print()` on `PrintableSummaryPage.tsx` all function operationally at the UI level.
- Deleting saved drafts/paths on `MyApplicationDashboardPage.tsx` removes entries from state and LocalStorage.

---

## 3. Incomplete Functionality

1. **Non-Verified States & Union Territories**: All 35 non-Himachal regions currently pretend to have verified portals, RPOs, and jurisdiction circles rather than cleanly stating `"Location available. Service requirements not yet verified."`
2. **Service Sub-Type Coverage Across All 5 Services**:
   - **Income Certificate**: Does not explicitly ask about document availability (residence proof, family income affidavit) or non-scheme general usage without forcing scholarship/EWS defaults.
   - **Caste Certificate**: Does not capture supporting community/lineage evidence availability separately for SC, ST, and OBC, and mixes OBC Non-Creamy Layer assumptions across categories.
   - **PAN Card**: Does not distinguish **Fresh PAN**, **Correction**, **Reprint**, and **Eligible Instant e-PAN**, nor does it detect if an applicant already possesses a PAN.
   - **Driving Licence**: Missing **Duplicate DL** workflow, age-vs-vehicle-class eligibility (16+ gearless up to 50cc, 18+ geared/LMV, 20+ transport), and conditional medical certificate logic.
   - **Passport**: Missing **Adult vs Minor** applicant distinction and **Re-issue** previous passport availability checks.
3. **Interactive Portal Links**: Roadmap and Service Details pages display plain-text domain strings (e.g., `edistrict.hp.gov.in`, `sarathi.parivahan.gov.in`) instead of clickable official links (`https://himseva.hp.gov.in/`, `https://himachal.nic.in/transport/`, `https://sarathi.parivahan.gov.in/`, `https://www.incometax.gov.in/`, `https://www.passportindia.gov.in/`).
4. **Data Source & Verification Traceability**: No structured verification metadata (`officialSourceUrl`, `verificationStatus`, `lastVerifiedDate`) exists in `src/types.ts` or `src/data/sevapathData.ts`, and `SERVICE_DATA_SOURCES.md` does not exist.
5. **Checklist Requirement Classification**: `ChecklistItem` lacks a `required` vs `conditional` indicator and completion percentage summary on the checklist screen.

---

## 4. Incorrect Logic

1. **Fabricated Districts for Non-HP States (`src/data/sevapathData.ts`, lines 438–470)**:
   - `getDistrictsForRegion()` generates synthetic districts (`"${stateName} Capital / HQ"`, `"${stateName} Urban Circle"`, `"${stateName} Rural / Tehsil"`) with invented RTO codes (`${short}-01`, `-02`, `-03`) and generic Tehsil names.
2. **Pre-Completed Documents in `buildPersonalizedChecklist()` (`src/data/sevapathData.ts`, lines 896–1103)**:
   - Every service automatically marks the first 2–3 checklist items as `done: true` (assuming the user already owns Aadhaar Card, Residence Proof, Photographs, Class 10th Marksheet, Paternal Lineage Proof, and Form 1/1A).
3. **Hardcoded Fees & Timelines Ignoring User Selections**:
   - `ResultsDashboardPage.tsx` (lines 35–47) hardcodes `'₹30'` (income/caste), `'₹107'` (pan), `'₹500'` (dl), and `'₹1,500'` (passport), ignoring Tatkaal, e-PAN only, Minor, Duplicate, or Renewal options.
   - `HomePage.tsx` (lines 205–214) hardcodes `'7–15 days · Tehsil / e-District'`, `'48 hrs e-PAN · ₹107'`, and `'15–30 days · ₹1,500'`.
   - `getServiceMetadataForLocation()` and `buildRoadmapSteps()` embed outdated or unverified fees (`₹15 – ₹50`, `₹1,500` / `₹3,500`, `₹107` / `₹72`, `₹200 – ₹700`) and absolute timelines (`48 hrs`, `1–3 working days`, `7–15 working days`).
4. **Caste Certificate Cross-Contamination in `buildWarnings()` (lines 1145–1174)**:
   - `buildWarnings()` unconditionally outputs `"Missing OBC Non-Creamy Layer Income Link"` even when the user selected **Scheduled Caste (SC)** or **Scheduled Tribe (ST)**.
5. **Static Warnings & Roadmaps**:
   - `buildWarnings()` ignores user answers (e.g., missing supporting evidence, existing PAN duplicate trap, missing LL for Permanent DL, age/vehicle eligibility, missing previous passport for Reissue) and uses absolute claims (`"causes instant failure"`, `"will be put on hold"`).
   - `buildRoadmapSteps()` takes `(serviceId, stateName, districtName)` without `answers` or `conditionalAnswers`, yielding identical steps for Fresh vs Reissue Passport, LL vs Permanent vs Renewal vs Duplicate DL, and Fresh vs Correction vs Reprint vs Instant e-PAN.
6. **Unverified Income Certificate Rules**:
   - Hardcodes `"Notarized ₹10 stamp paper declaration"` and assumes `"student"` / `"scholarship"` by default rather than neutral family income from known sources via affidavit/self-declaration and optional occupation-specific evidence.
7. **Always-Required Medical/e-KYC Assumptions in DL**:
   - `SERVICES.dl` defaults to first-time applicant and treats Form 1 / Form 1A identically across stages rather than clearly distinguishing Renewal / Duplicate vs LL / Permanent DL and conditional Form 1A.

---

## 5. Potential Bugs

1. **`startNewApplication()` Does Not Reset Active Session (`src/context/SevaPathContext.tsx`, lines 362–370)**:
   - Calling `startNewApplication()` navigates to `'state'` without clearing `activeAppId`, `questionIndex`, `answers`, `conditionalAnswers`, or `checklist`. If a user opens `"Start new path"` from `MyApplicationDashboardPage` or clicks `"Find my service"`, they retain the previously loaded `activeAppId` and answers.
2. **`selectService()` Early Return Leaves Stale Answers (line 188)**:
   - `if (prev.selectedService === serviceId) return prev;` prevents resetting answers/checklist when starting a new application for the same `serviceId` (e.g., starting a second Income Certificate application for another district or applicant).
3. **`generatePersonalizedPath()` Overwrites Different Citizens' Applications (lines 305–310)**:
   - Looks up existing saved applications by `(serviceId, stateName, districtName)` instead of `activeAppId`. Creating a second application in Shimla for Income Certificate silently overwrites the first saved record, and regenerates `checklist` without preserving existing user `done` toggles for retained items.
4. **Hardcoded `updatedAt: '2026-12-02'` (`src/context/SevaPathContext.tsx`, lines 281, 323)**:
   - Drafts and generated paths write a static date string instead of the runtime date.
5. **Fragile LocalStorage Hydration (`loadWorkspace()`, lines 110–130)**:
   - No `schemaVersion` check or per-field sanitization: invalid `selectedService`, corrupted `answers`, missing `savedApps` fields, or legacy `checklist` items without new properties could cause runtime errors when `SERVICES[selectedService]` or `.questions` is accessed.
6. **Invalid Question Option Fallback**:
   - `SmartQuestionnairePage.tsx` uses `answers[currentQuestion.id] || currentQuestion.options[0].id` visually, meaning a user can click Next without explicitly storing non-default state if new questions are added later, unless `setAnswer` initializes or validates cleanly.
7. **Header `"New application"` Button on Dashboard (`Layout.tsx`, line 87)**:
   - Calls `handleNav('state')` directly instead of `startNewApplication()`, bypassing draft reset logic.

---

## 6. Government Information Requiring Verification

| Item | Current Value in Code | Issue / Verification Finding |
|---|---|---|
| HP e-District Portal URL | `edistrict.hp.gov.in` | Migrated to official **HimSeva Portal** (`https://himseva.hp.gov.in/`). |
| HP Transport Portal | Omitted (`sarathi.parivahan.gov.in` only) | Should reference both `https://himachal.nic.in/transport/` and `https://sarathi.parivahan.gov.in/`. |
| Income Certificate Stamp Paper / Notarization | `"Notarized ₹10 stamp paper declaration"` | Unverified universal mandate; HimSeva lists residence proof + affidavit stating family income from known sources, plus occupation income proof where applicable. |
| Income / Caste HP Fees | `'₹15 – ₹50'` / hardcoded `'₹30'` | Unverified flat figure; HimSeva separates government/portal charges from optional Lok Mitra Kendra (LMK) / Sugam centre charges and states fees vary/should be verified on portal. |
| Caste Certificate Lineage / Income | Mixed OBC ₹8L note across Caste view; assumes father/Jamabandi always ready | SC, ST, and OBC have distinct rules; income ceiling applies to OBC (Non-Creamy Layer), not SC/ST. |
| PAN Card Forms & Fees | Hardcodes `₹107` / `₹72` & omits Instant e-PAN / standalone Reprint | `https://www.incometax.gov.in/` provides free Instant e-PAN for eligible Aadhaar-OTP applicants; Protean/UTIITSL fee varies across Form 49A, Correction/Changes, and standalone Reprint (~₹50 domestic reprint vs ₹101–₹107 paperless/physical dispatch). |
| Driving Licence Fees & Medical Rule | Hardcodes `₹500` / `₹200 – ₹700` & omits Duplicate DL | `https://sarathi.parivahan.gov.in/` and `https://himachal.nic.in/transport/` split LL, DL test/issue, Renewal, Duplicate, and Smart Card fees; Form 1A medical certificate applies conditionally (e.g., age 40+ or transport categories), not to every applicant. |
| Passport Fees & Jurisdiction | Hardcodes outdated `₹1,500` / `₹3,500`; omits Minor / Reissue checks; `RPO Shimla` PSK/POPSK mapping imprecise | Outdated fee figures (Passports Amendment Rules 2026 revised fees; vary by Adult vs Minor, 36 vs 60 pages, Normal vs Tatkaal, Fresh vs Lost/Damaged). RPO Shimla oversees PSK Shimla plus POPSKs (Palampur, Hamirpur, etc. per `passportindia.gov.in` district jurisdiction). |
| Other 27 States & 8 UTs | Claims `"configured"` with synthetic districts & unverified portal/RPO rules | Must display `"Location available. Service requirements not yet verified."` and avoid fabricated districts/rules. |

---

## 7. Missing Functionality

1. **Centralized Source Verification Registry** (`SERVICE_DATA_SOURCES.md` + runtime citations in `sevapathData.ts` showing official source URL, verification status, category, state, and last verified date).
2. **Verification Status Badges & Disclaimers** across Service Details, Results Dashboard, State/District Selection, and Printable Summary (`"Officially verified"`, `"Variable; check official portal"`, `"Not verified. Confirm with the relevant government department."`).
3. **Explicit Document Availability Questions** in the questionnaire (e.g., Residence proof available?, Income affidavit available?, SC/ST/OBC supporting evidence available?, Existing PAN check?, Valid LL check?, Previous passport check?) without ever requesting actual Aadhaar, PAN, or Passport numbers.
4. **Checklist Readiness Percentage & Progress Preservation**: Clear completion percentage calculation + preserving user manual checkmarks when editing questionnaire answers where items remain applicable.
5. **Separated Government Fees vs Service Centre Charges**: Distinct breakdown on Service Details, Results Dashboard, and Printable Summary.
6. **Non-Verified State Guardrail UI**: Clear messaging when a user selects any State/UT outside Himachal Pradesh, preventing presentation of unverified district offices as verified facts while still supporting Central portal links cleanly.
7. **Complete Documentation Suite**: `PROJECT_AUDIT.md`, `SERVICE_DATA_SOURCES.md`, `TEST_REPORT.md`, and `README.md`.

---

## 8. Technical Risks

1. **State Synchronization & Stale Closure Risk**: `SevaPathContext.tsx` mixes `useCallback` dependencies on `workspace.savedApps` with functional `setWorkspace((prev) => ...)` updates; editing answers after generating a path could overwrite or fail to sync `savedApps` unless `activeAppId` is tracked consistently.
2. **Schema Drift in LocalStorage**: Users with existing `sevapath_workspace_v1` entries from earlier runs may have old answer IDs (`salaried_agri`, etc.) or `checklist` items missing new fields (`kind`). Without deterministic migration/sanitization, editing or resuming old drafts could break UI lookups.
3. **TypeScript Strictness (`tsc --noEmit`)**: Adding verification metadata, conditional sub-flows, and optional properties requires updating all 14 pages and data helpers cleanly so `npm run lint` passes with zero errors.
4. **Print Layout & Responsive Overflow**: Long official URLs, fee-status subtitles, and multi-line verification notices must wrap cleanly inside narrow cards, mobile viewports (`375px`), and `@media print` A4 output without horizontal scrolling or clipped text.
