# SevaPath — Verification & Test Report

**Test Date:** 2026-12-02  
**Build & Runtime Environment:** Vite v8.4.1 · TypeScript (`tsc --noEmit`) · Node v22.23.5 · Headless Chromium (Playwright)

---

## 1. Build, Type-Check & Lint Results

| Check | Command | Result | Notes |
|---|---|---|---|
| TypeScript Type Check | `npm run lint` (`tsc --noEmit`) | Passed (exit code `0`) | Zero type or import errors across `src/` |
| Production Bundle Build | `npm run build` (`vite build`) | Passed (exit code `0`, `568ms`) | Transformed 1,677 modules into `dist/` |
| AI Studio Build & Lint Tools | `compile_applet` + `lint_applet` | Passed | Verified clean compilation and lint |
| Dev Server Availability | `http://127.0.0.1:3000` | Passed (`HTTP 200`) | Served updated app cleanly after restart |

---

## 2. Domain Logic & Data Integrity Suite (`npx tsx`)

Executed direct programmatic assertions against `src/data/sevapathData.ts` (`ALL_ASSERTIONS_PASSED`):

- Verified all **36 regions** (28 States + 8 Union Territories) exist in `INDIAN_REGIONS`.
- Verified **Himachal Pradesh** is the sole state with `verified: true` and all **12 real districts** (`Bilaspur`, `Chamba`, `Hamirpur`, `Kangra`, `Kinnaur`, `Kullu`, `Lahaul and Spiti`, `Mandi`, `Shimla`, `Sirmaur`, `Solan`, `Una`).
- Verified all 35 non-Himachal regions return `[]` from `getDistrictsForRegion()` (no synthetic districts) and display `"Location available. Service requirements not yet verified."`.
- Verified unconfirmed checklist items default to `done: false`.
- Verified removing/switching conditional triggers updates active checklist items cleanly (e.g., `Salary` -> `Business` removes `inc-src-salary` and adds `inc-src-biz`).
- Verified Caste SC/ST paths never trigger OBC Non-Creamy Layer income rules or warnings.
- Verified PAN duplicate warning triggers when applicant selects Fresh PAN / Instant e-PAN while reporting an existing PAN.
- Verified Driving Licence checks age vs vehicle class eligibility and valid Learner Licence status for Permanent DL without imposing Form 1A on every applicant.

---

## 3. End-to-End Browser & Responsive Verification (Playwright Chromium)

Executed automated Playwright Chromium E2E test against live `http://127.0.0.1:3000` (`PLAYWRIGHT_FULL_E2E_PASSED`):

### 3.1 All 14 Screens & Console / Overflow Checks
- Visited all 14 hash routes (`home`, `explore`, `state`, `district`, `service`, `questionnaire`, `review`, `results`, `checklist`, `warnings`, `roadmap`, `my-applications`, `print`, `how-it-works`).
- Verified non-empty primary heading (`<h1>`) and **zero console errors / zero uncaught page errors** across the entire run.
- Verified **zero horizontal overflow** (`document.documentElement.scrollWidth <= window.innerWidth + 1`) on both:
  - Desktop (`1280x800`)
  - Mobile (`375x812`) — after fixing initial mobile header overflow in `Layout.tsx` and mobile location banner wrapping in `ExploreServicesPage.tsx`.

### 3.2 Scenario Walkthroughs
1. **Scenario 1 — Rahul · Himachal Pradesh · Shimla · Income Certificate · Salary · Residence Available · Affidavit Available:**
   - Verified Results Dashboard displays `Shimla, Himachal Pradesh` and structured `"Variable; check official portal"` fee/timeline status.
   - Verified initial checklist marks only user-confirmed `Residence Proof` and `Income Affidavit` completed (`2 of 5 completed`) and marks `Salary Slip` as `Conditional`.
   - Verified manual checklist toggle (`3 of 5 completed`) persists when editing `income_source` from `Salary` to `Business`, while `Salary Slip` is removed and `Business / Self-Employment Income Statement` is added.
2. **Scenario 2 — Aman · Himachal Pradesh · Kangra · Caste Certificate · SC · Supporting evidence Not available:**
   - Verified SC checklist keeps `SC Category Supporting Evidence` pending (`done: false`) and excludes OBC income items.
   - Verified Warning Centre surfaces `Scheduled Caste (SC) Supporting Evidence Not Available` with zero OBC Non-Creamy Layer warnings.
3. **Scenario 3 — Simran · Himachal Pradesh · Mandi · Passport · Fresh · Adult · Normal:**
   - Verified Results & Roadmap display `Mandi, Himachal Pradesh`, `RPO Shimla`, `0% (0/4)` unconfirmed readiness, `"Variable; check Fee Calculator"`, and clickable `https://www.passportindia.gov.in/` links.
4. **Scenario 4 — PAN Card (Duplicate PAN Safeguard):**
   - Verified Fresh PAN with existing PAN flagged triggers `Duplicate PAN` warning referencing Section 272B and directs to Correction/Reprint.
5. **Scenario 5 — Driving Licence (Duplicate DL Route):**
   - Verified Duplicate DL checklist generates `Lost/Damaged DL Affidavit & Police Report / FIR` instead of Learner Licence test steps.
6. **Non-Verified State Check (`Maharashtra`):**
   - Verified District Selection displays `"Location available. Service requirements not yet verified."`, zero fake districts, and quick switch back to Himachal Pradesh.
7. **LocalStorage Persistence & Print Media Check:**
   - Verified created/updated paths persist across full `page.reload()` on `#/my-applications`.
   - Verified `@media print` hides `.no-print` header navigation cleanly on `#/print`.
