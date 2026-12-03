# SevaPath — Remaining Issues & External Dependencies (`REMAINING_ISSUES.md`)

**Report Date:** `2026-12-02`

This document records items that remain intentionally unimplemented or externally dependent after completing the full functional audit, bug fixes, and end-to-end verification.

---

## 1. Missing Local Reference Document
- **`SevaPath_Research_Report.pdf` Not Present in Repository:** No PDF research attachment exists in the workspace root or `/design` directory (`SERVICE_DATA_SOURCES.md` documents the verified official portal sources actually referenced). All rule summaries rely strictly on the official portals cited (`himseva.hp.gov.in`, `himachal.nic.in/transport`, `sarathi.parivahan.gov.in`, `incometax.gov.in`, `passportindia.gov.in`, `esewa.punjab.gov.in`, `saralharyana.gov.in`, `edistrict.delhigovt.nic.in`).

## 2. Live Government Portal & Verification Dependencies
- **No Live Portal Submission or Status API:** SevaPath does not submit applications to HimSeva, Sarathi, Income Tax, Passport Seva, e-District Delhi, Antyodaya-Saral Haryana, or e-Sewa Punjab, and cannot verify real citizen documents against DigiLocker, UIDAI, or Parivar Pehchan Patra (PPP) APIs. All checklist completions and document readiness statuses remain strictly **self-reported**.
- **Dynamic Official Fees & Service-Centre Charges:** Official portal fees, CSC / Lok Mitra Kendra / Sewa Kendra charges, and live SLA timelines are intentionally flagged to check directly on the official state or central portal rather than hardcoding stale fee tables.

## 3. Unverified States & Union Territories
- **32 Unverified States/UTs (`Coverage Coming Soon`):** Only Himachal Pradesh (Primary Verified Demo · 12 Districts) plus Punjab, Haryana, and Delhi (NCT) have mapped state-level Income/Caste workflows and districts. All other 24 States and 8 UTs remain marked `"Coverage Coming Soon – Requirements are being verified."` with zero synthetic districts.

## 4. Intentional Privacy & Persistence Boundaries
- **Browser-Local Storage Only (`localStorage`):** User profiles, document statuses, answers, and saved applications persist locally inside the browser (`sevapath_workspace_v3`) rather than a remote database/server authentication backend. Clearing browser site data resets local accounts back to the 3 seeded demo accounts.
- **No Persistent File Uploads:** Files selected in `My Documents` are held solely in React runtime memory (`temporaryUploads`) for immediate visual review and are discarded on reload or logout.

## 5. AI Document Assistant Disabled
- **`ENABLE_AI_DOCUMENT_ASSISTANT = false`:** `src/pages/AiAssistantPage.tsx` and `src/services/ai/aiService.ts` remain a non-functional Coming Soon placeholder with zero Gemini/LLM API calls, keeping all Early Mistake Finder checks 100% deterministic.
