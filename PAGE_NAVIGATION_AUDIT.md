# SevaPath — Page-to-Page Navigation Audit & Fix Report (`PAGE_NAVIGATION_AUDIT.md`)

**Audit Date:** `2026-12-02`  
**Stack Audited:** React 19 + TypeScript + Vite (`tsc --noEmit` PASS · `vite build` PASS · Playwright Chromium Navigation Suite `22/22` PASS)

---

## 1. All Pages Inspected (18 Hash-Routed Pages + Layout Shell)

1. `HomePage.tsx` (`#/home`)
2. `CitizenProfilePage.tsx` (`#/profile`)
3. `DocumentVaultPage.tsx` (`#/documents`)
4. `ExploreServicesPage.tsx` (`#/explore`)
5. `StateSelectionPage.tsx` (`#/state`)
6. `DistrictSelectionPage.tsx` (`#/district`)
7. `ServiceDetailsPage.tsx` (`#/service`)
8. `SmartQuestionnairePage.tsx` (`#/questionnaire`)
9. `AnswerReviewPage.tsx` (`#/review`)
10. `EarlyMistakeFinderPage.tsx` (`#/mistake-finder`)
11. `ResultsDashboardPage.tsx` (`#/results`)
12. `DocumentChecklistPage.tsx` (`#/checklist`)
13. `WarningCentrePage.tsx` (`#/warnings`)
14. `ApplicationRoadmapPage.tsx` (`#/roadmap`)
15. `MyApplicationDashboardPage.tsx` (`#/my-applications`)
16. `PrintableSummaryPage.tsx` (`#/print`)
17. `HowItWorksPage.tsx` (`#/how-it-works`)
18. `AiAssistantPage.tsx` (`#/ai-assistant`)
19. Shared Shell & Forms: `Layout.tsx`, `CitizenAuthGate.tsx`, `CitizenProfileForm.tsx`, `ProfileSummary.tsx`, `DocumentUpload.tsx`, `MistakeFinderDashboard.tsx`, `SevaPathContext.tsx`, `App.tsx`, `types.ts`

---

## 2. Broken Page Connections & Root Causes Found

| # | Broken Connection / Defect | Root Cause | Resolution |
|---|---|---|---|
| 1 | **District Selection jumped straight to Income Certificate** when walking `Home -> Profile -> State -> District -> Continue` on demo accounts | `demoAccountsData.ts` seeded `serviceExplicitlySelected: true` for all 3 demo citizens, and `DistrictSelectionPage.tsx` branched on `serviceExplicitlySelected` — causing Continue to bypass `#/explore` and open `#/service` (`Income Certificate`). | Added dedicated transient `pendingServiceRoute` inside `SevaPathContext` set ONLY by `startNewApplication(presetServiceId)` and cleared on `explore`, `service`, `home`, `profile`, or account switches. `DistrictSelectionPage` now routes to `#/explore` (`Continue to Service Selection`) by default, and also provides `"Or browse all 5 services"` when preset. |
| 2 | **Missing `Profile -> State Selection` navigation** | `CitizenProfilePage.tsx` and `ProfileSummary.tsx` linked only to `My Documents` and `Explore Services`, omitting `State Selection`. | Added `Select State & District` (`navigate('state')`) in `CitizenProfilePage` header and `Next: Select State & District` in `ProfileSummary`, plus `Back to My Profile` on `StateSelectionPage`. |
| 3 | **Missing `Answer Review -> My Documents` navigation** | `AnswerReviewPage.tsx` linked only to `mistake-finder` and `results`, skipping `My Documents` in the primary step sequence. | Added `Next: Check My Documents` (`navigate('documents')`) on `AnswerReviewPage`, and bottom `Back to Answer Review` + `Next: Run Early Mistake Finder` controls on `DocumentVaultPage`. |
| 4 | **Invalid hash / route silently returned to Homepage** | `parseHashRoute()` silently returned `'home'` for unrecognized hashes, `navigate()` did not validate against `VALID_PAGES`, and `App.tsx` `default:` returned `<HomePage />`. | Added `invalidRouteAttempt` tracking in `SevaPathContext` and an explicit `InvalidRouteFallback` recovery screen in `App.tsx` with `"Go Back"`, `"Explore Services"`, and `"Return to Homepage"` actions. |
| 5 | **Unvalidated profile submit & unsaved default answers before navigation** | `CitizenProfileForm.handleSubmit` navigated to Review mode even if `fullName` or `dateOfBirth` were empty; `SmartQuestionnairePage` did not commit fallback default/conditional options if user clicked Next without clicking an option; `ApplicationRoadmapPage` navigated to `my-applications` without persisting unsaved roadmap steps if `activeAppId` was empty. | Added required-field validation before save/review in `CitizenProfileForm`; added `commitCurrentSelection()` in `SmartQuestionnairePage`; added `saveRoadmapAndGoDashboard()` on `ApplicationRoadmapPage`. |
| 6 | **State/Answer edits out of sync with checklist / saved applications** | `updateProfile` synced `selectedState`/`selectedDistrict` without rebuilding `checklist`; `setAnswer` and `setConditionalAnswer` did not sync the active `SavedApplication` inside `savedApps`; `DocumentUpload` kept stale `sampleDetails` state on account switch. | Updated `updateProfile` to rebuild `checklist` on state/district changes; updated `setAnswer` and `setConditionalAnswer` to sync `savedApps`; added `useEffect` reset + save confirmation in `DocumentUpload`. |
| 7 | **Missing `Back to My Documents` on Early Mistake Finder** | `MistakeFinderDashboard.tsx` top action bar had `Re-run Checks` and `View Readiness & Roadmap`, without a top `Back` button to `My Documents`. | Added `My Documents` (`onAction('documents')`) back button in `MistakeFinderDashboard.tsx`. |

---

## 3. Files Modified

- `src/context/SevaPathContext.tsx`
- `src/App.tsx`
- `src/pages/CitizenProfilePage.tsx`
- `src/components/profile/ProfileSummary.tsx`
- `src/components/profile/CitizenProfileForm.tsx`
- `src/pages/StateSelectionPage.tsx`
- `src/pages/DistrictSelectionPage.tsx`
- `src/pages/SmartQuestionnairePage.tsx`
- `src/pages/AnswerReviewPage.tsx`
- `src/pages/DocumentVaultPage.tsx`
- `src/components/documents/DocumentUpload.tsx`
- `src/components/mistakeFinder/MistakeFinderDashboard.tsx`
- `src/pages/ApplicationRoadmapPage.tsx`

---

## 4. End-to-End Navigation Test Table

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| Homepage → Profile | Profile opens | `Citizen Personal Profile` opened (`#/profile`) | **PASS** |
| Profile → State | State opens | `Where are you applying from?` opened (`#/state`) via `Next: Select State & District` | **PASS** |
| State → District | District opens | `Choose your district` opened (`#/district`) with saved state | **PASS** |
| District → Services | Services open | `Explore citizen services` opened (`#/explore`) without auto-selecting Income | **PASS** |
| Services → Details | Selected service opens | Selected service (`Caste Certificate` / all 5 services) opened (`#/service`) | **PASS** |
| Details → Questionnaire | Correct questions open | Service-specific conditional questionnaire opened (`#/questionnaire`) | **PASS** |
| Questionnaire → Review | Answers appear | Confirmed & Back-edited answers (`OBC`) displayed (`#/review`) | **PASS** |
| Review → Documents | Document Vault opens | `Citizen Document Selection & Vault` opened (`#/documents`) | **PASS** |
| Documents → Mistake Finder | Checks run | `Early Mistake Finder` ran deterministic checks (`#/mistake-finder`) | **PASS** |
| Mistake Finder → Results | Results appear | `Personalized Path Ready` Readiness Dashboard opened (`#/results`) | **PASS** |
| Results → Checklist | Checklist opens | `Document Checklist` opened (`#/checklist`) | **PASS** |
| Checklist → Warnings | Warnings open | `Warning Centre` opened (`#/warnings`) | **PASS** |
| Warnings → Roadmap | Roadmap opens | `Application Roadmap` opened (`#/roadmap`) & step marked completed | **PASS** |
| Roadmap → My Applications | Dashboard opens | `My Application Dashboard` opened (`#/my-applications`) with saved entry | **PASS** |

---

## 5. Complete Page & Button Navigation Audit

| Page | Button | Expected Action | Actual Action | Status |
|---|---|---|---|---|
| `Layout` | Brand Logo / `Home` | Navigate to `#/home` | Opens Homepage | **PASS** |
| `Layout` | `My Profile` / `Citizen Login` | Navigate to `#/profile` | Opens Profile or Auth Gate | **PASS** |
| `Layout` | `My Documents` | Navigate to `#/documents` | Opens Document Vault or Auth Gate | **PASS** |
| `Layout` | `Explore services` | Navigate to `#/explore` | Opens Explore Services | **PASS** |
| `Layout` | `Mistake Finder` | Navigate to `#/mistake-finder` | Opens Early Mistake Finder | **PASS** |
| `Layout` | `How it works` | Navigate to `#/how-it-works` | Opens How It Works | **PASS** |
| `Layout` | `Switch citizen account` / `Logout` | Switch isolated workspace / sign out | Switches cleanly / shows signed-out gate | **PASS** |
| `Layout` | `My application` / `New application` | Open `#/my-applications` or start new flow | Opens Dashboard or `#/explore` | **PASS** |
| `HomePage` | `My Profile (X%)` / `Citizen Login / Profile` | Open `#/profile` | Opens Profile or Sign-In Gate | **PASS** |
| `HomePage` | `Find my service` | Reset preset & open `#/explore` | Opens Explore Services | **PASS** |
| `HomePage` | `Early Mistake Finder` | Open `#/mistake-finder` | Opens Early Mistake Finder | **PASS** |
| `HomePage` | `See how it works` / `View all services` | Scroll / navigate `#/explore` | Scrolls smoothly / opens `#/explore` | **PASS** |
| `HomePage` | Service Card `Start` (`PAN Card`, etc.) | Preset service & open `#/state` -> `#/district` -> `#/service` | Routed `State -> District -> PAN Card` details | **PASS** |
| `HomePage` | `Choose your state` | Open `#/state` | Opens State Selection | **PASS** |
| `CitizenProfilePage` | `Save & Review Profile` | Validate required fields, save, switch to Review | Validates empty name/DOB & opens Review | **PASS** |
| `CitizenProfilePage` | `Select State & District` / `Next: Select State & District` | Open `#/state` | Opens State Selection | **PASS** |
| `CitizenProfilePage` | `My Documents` / `Explore Services` | Open `#/documents` / `#/explore` | Navigates accurately | **PASS** |
| `StateSelectionPage` | `Continue to District Selection` | Save selected state & open `#/district` | Opens District Selection for chosen state | **PASS** |
| `StateSelectionPage` | `Back to services` / `Back to My Profile` | Return to `#/explore` / `#/profile` | Navigates cleanly to chosen destination | **PASS** |
| `DistrictSelectionPage` | `Continue to Service Selection` | Save district & open `#/explore` (default) | Opens `#/explore` without Income lock-in | **PASS** |
| `DistrictSelectionPage` | `Previous: State Selection` / `Change state` | Return to `#/state` preserving state | Opens `#/state` cleanly | **PASS** |
| `ExploreServicesPage` | Card `Start Application` (all 5 services) | Save selected service & open `#/service` | Opens chosen service details | **PASS** |
| `ServiceDetailsPage` | Service Tabs + `Start Smart Questionnaire` | Switch service / open `#/questionnaire` at Q1 | Opens chosen service's questions | **PASS** |
| `ServiceDetailsPage` | `Run Early Mistake Finder` / `Back to District Selection` | Open `#/mistake-finder` / `#/district` | Navigates cleanly | **PASS** |
| `SmartQuestionnairePage` | `Next: Question N` / `Next: Review Answers` / `Previous` | Save current option + conditional & step | Preserves answers forward & backward | **PASS** |
| `SmartQuestionnairePage` | `Save & resume later` | Save draft & open `#/my-applications` | Saves draft & opens Dashboard | **PASS** |
| `AnswerReviewPage` | `Next: Check My Documents` / `Generate My Personalized Path` | Open `#/documents` / save ready app & open `#/results` | Both navigation paths verified | **PASS** |
| `AnswerReviewPage` | `Edit` links & `Run Early Mistake Finder` | Jump to question/profile/district/service or `#/mistake-finder` | Returns cleanly with state intact | **PASS** |
| `DocumentVaultPage` | `Back to Answer Review` / `Next: Run Early Mistake Finder` | Open `#/review` / `#/mistake-finder` | Navigates after saving document statuses | **PASS** |
| `EarlyMistakeFinderPage` | `My Documents` / `Re-run Checks` / `View Readiness & Roadmap` / `View AI Roadmap` | Navigate/rerun checks/save ready app -> `#/results` / `#/ai-assistant` | All 4 buttons verified | **PASS** |
| `ResultsDashboardPage` | `Open checklist`, `Warning Centre`, `Application Roadmap`, `Printable summary` | Open respective detail pages | All hub & header CTAs verified | **PASS** |
| `DocumentChecklistPage` | `Back to Results Dashboard`, `View Warning Centre`, `Next: Application Roadmap` | Navigate with persisted checklist overrides | All 3 buttons verified | **PASS** |
| `WarningCentrePage` | `Back to Results Dashboard`, `Edit answers`, `Document Checklist`, `View Application Roadmap` | Navigate cleanly | Verified | **PASS** |
| `ApplicationRoadmapPage` | `Mark Completed`, `Printable Summary`, `Warning Centre`, `Go to My Application Dashboard` | Persist steps & navigate (`#/print`, `#/warnings`, `#/my-applications`) | Steps persisted across Print & Dashboard | **PASS** |
| `PrintableSummaryPage` | `Back to Results Dashboard` / `Print Sheet` | Return to `#/results` / trigger `window.print()` | Back verified; print sheet rendered cleanly | **PASS** |
| `MyApplicationDashboardPage` | `Edit answers`, `Print summary`, `View Readiness` / `Resume`, `Delete`, `Start new path` | Hydrate selected app & navigate | All verified across 3 demo accounts | **PASS** |
| `HowItWorksPage` & `AiAssistantPage` | `Find my service`, `Back to Early Mistake Finder`, `Go to My Documents` | Navigate to `#/explore`, `#/mistake-finder`, `#/documents` | Verified in Chromium | **PASS** |
| `InvalidRouteFallback` | `Go Back`, `Explore Services`, `Return to Homepage` | Recover from `#/non-existent-route` | Rendered error alert & recovered cleanly | **PASS** |

---

## 6. Routes Fixed & Validation Summary

- **Routes Checked:** All 18 `RoutePage` entries (`home`, `profile`, `documents`, `explore`, `state`, `district`, `service`, `questionnaire`, `review`, `mistake-finder`, `results`, `checklist`, `warnings`, `roadmap`, `my-applications`, `print`, `how-it-works`, `ai-assistant`) match 1:1 across `src/types.ts`, `VALID_PAGES` in `src/context/SevaPathContext.tsx`, and `switch (page)` in `src/App.tsx`.
- **Invalid Route Guard:** Navigating to an unknown hash (`#/non-existent-route`) displays `InvalidRouteFallback` instead of silently swapping to `HomePage`.

---

## 7. Data Persistence & Back Navigation Results

- **Profile Validation:** Submitting empty `Full Legal Name` or `Date of Birth` blocks transition to Profile Review mode with an inline error alert.
- **Back Navigation:** Stepping forward from `Caste Certificate` Q1 (`OBC`) to Q2 and clicking `Previous` preserved both the `OBC` answer and its conditional `OBC Non-Creamy Layer Income Proof` panel, then carried them through `Answer Review`, `Early Mistake Finder`, `Results`, and `My Applications`.
- **Roadmap & Checklist Sync:** Marking roadmap step 1 completed persisted across `Roadmap -> Print -> Results -> Roadmap -> My Applications`.

---

## 8. Five-Service & Multi-Account Test Results

- **5 Services Tested Independently (`Income Certificate`, `Caste Certificate`, `PAN Card`, `Driving Licence`, `Passport`):** Each opened its own `Service Details`, tailored `Smart Questionnaire`, personalized `Document Checklist`, and portal links (`himseva.hp.gov.in`, `incometax.gov.in`, `sarathi.parivahan.gov.in`, `passportindia.gov.in`).
- **3 Demo Accounts Tested (`Rahul Sharma`, `Aman Kumar`, `Simran Verma`):** Switching accounts updated `Citizen Profile` inputs and `My Applications` drafts cleanly (`HP-KNG-CST-2026`, `HP-MND-PSP-2026`) with zero cross-account leakage, persisted across reload, and hid private citizen views upon `Logout`.

---

## 9. Remaining Issues

- **Disabled AI Stub (`ENABLE_AI_DOCUMENT_ASSISTANT = false`):** Intentional coming-soon placeholder (`#/ai-assistant`); no external LLM calls are made.
- **External Government Portals:** Final submission, live status polling, fee payment, and document verification happen on external official portals (`himseva.hp.gov.in`, `sarathi.parivahan.gov.in`, `incometax.gov.in`, `passportindia.gov.in`).
- **Browser Print Spooling:** `#/print` layout and back navigation were verified in headless Chromium; native OS `window.print()` dialog UI is browser-controlled.
