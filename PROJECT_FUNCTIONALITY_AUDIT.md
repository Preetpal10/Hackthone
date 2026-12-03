# SevaPath — Complete End-to-End Functional Audit (`PROJECT_FUNCTIONALITY_AUDIT.md`)

**Audit Date:** `2026-12-02`  
**Stack Audited:** React 19 + TypeScript + Vite + Tailwind CSS v4 (18 Hash-Routed Pages, LocalStorage v3 Multi-Account Workspace)

---

## 1. Existing Features & Page Inventory (18 Pages)

| Page / Route | Component | Implementation Status | Role in User Journey |
|---|---|---|---|
| `#/home` | `HomePage` | Implemented (Missing direct Login/Logout CTA) | Landing hero, 5 service entry points, profile shortcut |
| `#/profile` | `CitizenProfilePage` | Implemented (Missing Logout / Session Guard) | Basic/Residential/Additional biodata, auto-age, completeness % |
| `#/documents` | `DocumentVaultPage` | Implemented (Lacks live checklist sync & clear self-reported wording) | Document vault statuses, expiry checks, temporary memory preview |
| `#/explore` | `ExploreServicesPage` | Implemented | Smart selection across 5 services with readiness % and explicit start |
| `#/state` | `StateSelectionPage` | Implemented | 28 States + 8 UTs selector (`HP`, `Punjab`, `Haryana`, `Delhi` supported) |
| `#/district` | `DistrictSelectionPage` | **Broken Flow** (Routes directly to `service` even when no service chosen) | District jurisdiction & Coverage Coming Soon notice |
| `#/service` | `ServiceDetailsPage` | **Incomplete State Localization** (Renders HP requirements for Punjab/Haryana/Delhi) | Service overview, issuing authority, official portals, Start Questionnaire |
| `#/questionnaire` | `SmartQuestionnairePage` | Implemented (Needs Haryana PPP & beneficiary/state cues) | Conditional questions with profile auto-fill indicators |
| `#/review` | `AnswerReviewPage` | Implemented (Highlights finding count; can improve inline mismatch warnings) | Answer summary, per-question edit, Early Mistake Finder banner |
| `#/mistake-finder` | `EarlyMistakeFinderPage` | Implemented (Uses `"Verified Ready"` phrasing on self-reported docs) | 5-bucket pre-check audit, `"Rahul S."` variation detection, action links |
| `#/results` | `ResultsDashboardPage` | **Incomplete Metrics** (Missing Profile %, Questionnaire %, 5-bucket breakdown) | Readiness overview, official links, hub links |
| `#/checklist` | `DocumentChecklistPage` | **Disconnected State Sync + Non-HP Copy** | Required vs conditional checklist toggle & completion % |
| `#/warnings` | `WarningCentrePage` | Implemented | Dynamic caveats & state limitations |
| `#/roadmap` | `ApplicationRoadmapPage` | **Missing Step Completion** (Read-only steps) | 4-step filing roadmap + external portal links |
| `#/my-applications` | `MyApplicationDashboardPage` | Implemented (Missing `createdAt` field & Logout button) | Saved drafts/ready applications, resume, print, delete |
| `#/print` | `PrintableSummaryPage` | Implemented | Print-ready A4 citizen sheet |
| `#/how-it-works` | `HowItWorksPage` | **Stale Copy** (Says `"No login"`, HP-only text) | Platform privacy & 4-stage explanation |
| `#/ai-assistant` | `AiAssistantPage` | Implemented (Disabled stub, 0 AI calls) | Future AI Document Assistant Coming Soon roadmap |

---

## 2. Working Features

1. **Multi-Account Isolation Engine (`SevaPathContext`)**: Separates **Rahul Sharma** (Shimla, Income), **Aman Kumar** (Kangra, Caste SC), **Simran Verma** (Mandi, Passport), and user-created custom accounts cleanly inside `localStorage['sevapath_workspace_v3']`.
2. **Citizen Profile & Privacy Guard (`CitizenProfileForm`, `profileService`)**: Auto-calculates age from DOB, computes core/optional completeness %, blocks Aadhaar (`\d{12}`), PAN (`[A-Z]{5}\d{4}[A-Z]`), and Passport (`[A-Z]\d{7}`) patterns, and persists after reload.
3. **Consent-Gated Memory-Only File Preview (`DocumentUpload`)**: Keeps selected preview files strictly in React memory (`temporaryUploads`), never serializing file bytes or filenames to `localStorage`.
4. **Early Mistake Finder (`mistakeFinderService`)**: Accurately detects `"Rahul S."` vs `"Rahul Sharma"` name variation, Driving Licence age gates (`<16`, `<18` LMV, `<20` Transport, `40+` Form 1A), PAN duplicate Section 272B risks, expired documents, and jurisdiction mismatches.
5. **AI Feature Isolation (`src/services/ai/aiService.ts`)**: `ENABLE_AI_DOCUMENT_ASSISTANT = false`, deterministic rules run offline with zero AI API calls.

---

## 3. Broken, Disconnected & Incomplete Functionality

1. **Broken Route on District Selection (`DistrictSelectionPage.tsx` lines 111, 220)**:
   - Clicking `Continue to Service Details` navigates unconditionally to `'service'` even when `serviceExplicitlySelected` is `false` (for example after `Choose your state` on `HomePage`). That silently opens **Income Certificate**, violating the explicit rule: *"After district selection, the service selection page opens. The application must not automatically select Income Certificate."*
2. **Missing Login & Logout Session Control (`SevaPathContext.tsx`, `Layout.tsx`, `HomePage.tsx`)**:
   - Users can switch between demo citizens, but there is no **Logout** button, no `isLoggedIn` session state, and no **Citizen Login** prompt when logged out so private profile/application views cannot be cleared or gated after sign-out.
3. **Disconnected Sync Between `My Documents` and `Personalized Document Checklist` (`sevapathData.ts`, `SevaPathContext.tsx`)**:
   - `buildPersonalizedChecklist()` ignores `documents` from `My Documents` and only checks questionnaire `answers`. Updating a document status in `My Documents` (e.g., marking Income Self-Declaration `Available`) updates `Early Mistake Finder` cleanly, **but does not update `DocumentChecklistPage` or `ResultsDashboardPage`**, creating contradictory readiness numbers across pages.
4. **Non-HP Checklist Copy Bug in `buildPersonalizedChecklist()` (`sevapathData.ts` lines 1208-1370)**:
   - Uses `isRegionVerified(stateName)` (`Himachal Pradesh` only) instead of `isSupportedServiceState(stateName)`. As a result, **Punjab**, **Haryana**, and **Delhi (NCT)** show `"Coverage Coming Soon..."` inside Income and Caste checklist items instead of their verified state portal guidance (`e-Sewa Punjab`, `Antyodaya-Saral Haryana + PPP`, `e-District Delhi`).
5. **Non-HP Requirements Copy Bug in `ServiceDetailsPage.tsx` (lines 166-182)**:
   - Displays Himachal Pradesh's `requirements` array (`HimSeva`, `Patwari`) even when `Punjab`, `Haryana`, or `Delhi (NCT)` is selected.
6. **Self-Reported Document Wording Risk (`mistakeFinderService.ts` line 367, `DocumentRequirementCheck.tsx` line 61)**:
   - Labels self-marked `Available` documents as `"Verified Ready"` / `"Ready"`, whereas requirements mandate making clear that a self-marked document is not officially verified by the government department.
7. **Incomplete Readiness Dashboard (`ResultsDashboardPage.tsx`)**:
   - Does not display **Profile completion %**, **Questionnaire completion %**, or explicit **Missing documents / Possible mistakes / Passed checks / Information requiring confirmation** metrics from the active workspace.
8. **Static Roadmap Steps (`ApplicationRoadmapPage.tsx`)**:
   - Citizens cannot mark individual roadmap steps as completed or save roadmap step completion per saved application.
9. **Missing `createdAt` Field on `SavedApplication` (`types.ts`, `SevaPathContext.tsx`, `MyApplicationDashboardPage.tsx`)**:
   - Only tracks `updatedAt` rather than preserving actual `createdAt` date alongside `updatedAt`.
10. **Stale Copy in `HowItWorksPage.tsx`**:
    - Claims `"No login"` and HP-only scope instead of describing local demo citizen accounts and 4 supported states + all-India central services.

---

## 4. Files Requiring Modification

- `src/types.ts` (Add `createdAt` and `completedRoadmapSteps` on `SavedApplication`; `completedRoadmapSteps` on `CitizenAccountWorkspace`)
- `src/context/SevaPathContext.tsx` (Add `isLoggedIn`, `loginAccount`, `logout`, `toggleRoadmapStep`, live vault-to-checklist sync, `createdAt`, `serviceExplicitlySelected` enforcement)
- `src/data/demoAccountsData.ts` (Add `createdAt` & `completedRoadmapSteps` on initial demo applications)
- `src/data/sevapathData.ts` (Support `documents` vault status & `STATE_SERVICE_RULES` inside `buildPersonalizedChecklist` for HP, Punjab, Haryana, Delhi; add `service.questions` state/profile refinements; add `createdAt` on `INITIAL_SAVED_APPLICATIONS`)
- `src/services/mistakeFinderService.ts` (Replace `"Verified Ready"` with `"Available in Vault (Unverified by Dept)"` so self-marked documents are never claimed officially verified)
- `src/components/mistakeFinder/DocumentRequirementCheck.tsx` (Distinguish self-reported `"Marked Available"` vs `"Officially Verified"`)
- `src/components/Layout.tsx` (Add Login / Logout controls & session-aware navigation)
- `src/pages/HomePage.tsx` (Show Demo Login CTA when logged out; preserve working Get Started / Explore Services / How It Works / Mistake Finder actions)
- `src/pages/CitizenProfilePage.tsx`, `src/pages/DocumentVaultPage.tsx`, `src/pages/MyApplicationDashboardPage.tsx` (Render clean Demo Citizen Login / Create Account gate when logged out + show `createdAt` & edit/resume controls when logged in)
- `src/pages/DistrictSelectionPage.tsx` (Route to `'explore'` when `!serviceExplicitlySelected` so Income Certificate is never auto-selected)
- `src/pages/ServiceDetailsPage.tsx` (Render state-specific requirements for Punjab, Haryana, Delhi, HP & explicit non-submission disclaimer)
- `src/pages/SmartQuestionnairePage.tsx` & `src/pages/AnswerReviewPage.tsx` (Surface Haryana PPP / profile reuse / highlighted missing & conflicting info)
- `src/pages/ResultsDashboardPage.tsx` (Add live Profile %, Questionnaire %, Document Readiness %, and Mistake Finder 5-bucket breakdown)
- `src/pages/DocumentChecklistPage.tsx` (Clarify self-confirmed status & live vault sync note)
- `src/pages/ApplicationRoadmapPage.tsx` (Add interactive step completion toggles persisted per application)
- `src/pages/HowItWorksPage.tsx` (Update stale copy)

---

## 5. Potential Risks

- **LocalStorage Schema Migration (`sevapath_workspace_v3`)**: Adding optional `isLoggedIn`, `createdAt`, and `completedRoadmapSteps` must sanitize gracefully against already-persisted `v3` objects so existing user sessions do not wipe or crash.
- **Checklist Override Preservation**: When syncing `My Documents` updates into `buildPersonalizedChecklist`, manual user overrides (`checklistOverrides`) must remain respected unless explicitly reset when changing service or toggling the linked question/document.
- **Unverified State Guard**: Enhancements for Punjab, Haryana, Delhi, and Central rules must keep unsupported states strictly labeled `"Coverage Coming Soon – Requirements are being verified."` without inventing fees, timelines, or synthetic districts.
