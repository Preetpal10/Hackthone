# SEVAPATH — AI Citizen Advisor Implementation & Verification Report

**Project:** SEVAPATH – Citizen Service Pathfinder  
**Feature:** AI Citizen Advisor & Shared Government Requirements Knowledge Base  
**Last Verified Date:** `2026-12-02` (Knowledge Base Registry)  
**Server Endpoint:** `POST /api/ai/advisor` (`server.ts` + `server/geminiService.ts`)  
**Client Routes:** `#/ai-assistant` and `#/ai-advisor` (`src/pages/AiAssistantPage.tsx`)  

---

## 1. Architecture & Grounding Overview

- **Shared Knowledge Base (`src/data/knowledgeBase.ts`):** Single TypeScript source of truth consumed by both the Express backend (`server/geminiService.ts`) and React UI. Every service record includes: Service Name, State, District jurisdiction details, Eligibility Requirements, Required Documents, Conditional Documents, Application Procedure, Dynamic Fees/Timeline notes, Official Portal URLs, Last Verified Date, and explicit verification status (`Verified`, `Pending Verification`, `Unavailable`, `Potentially Outdated`).
- **Secure Server-Side Gemini Integration (`server.ts` + `server/geminiService.ts`):** Uses `@google/genai` (`^3.7.0`) with `gemini-4-hydrogen` and strict JSON schema output (`Type` enum, `responseMimeType: "application/json"`). `MY_GEMINI_API_KEY` stays strictly on the server (`process.env.MY_GEMINI_API_KEY`).
- **Hallucination & URL Guardrails:** Official source URLs, verification badges, and verification dates are enforced deterministically on the server from `src/data/knowledgeBase.ts`, preventing invented URLs or unverified portal claims.
- **Privacy Safeguards:** Client-side (`detectSensitiveIdPattern`) and server-side (`detectSensitiveIdInText` + `scrubSensitiveIds`) regex guards block and redact 12-digit Aadhaar-like numbers, 10-character PAN-like patterns, and passport numbers.

---

## 2. UI Features & Entry Points

- **Entry Points:** Accessible from Citizen Dashboard (`MyApplicationDashboardPage.tsx`), `HomePage.tsx`, `ExploreServicesPage.tsx`, `Layout.tsx` account menu/mobile drawer/footer, and `EarlyMistakeFinderPage.tsx`.
- **Structured 8-Section Output:**
  1. `Understanding Your Situation`
  2. `Recommended Service` (with Knowledge Status badge & Last Verified Date)
  3. `Why This Service?`
  4. `Eligibility Information`
  5. `Required Documents`
  6. `Recommended Action Plan`
  7. `Official Sources`
  8. `Next Step` + direct **`Open <Service> in SEVAPATH`** action button (preserves active State & District context).

---

## 3. Verification Scenarios & Results

| # | Scenario | Expected Behaviour | Verification Result |
|---|---|---|---|
| 1 | Scholarship Income Certificate | Recommends `Income Certificate`, adapts to active State/District, links to `Open Income Certificate in SEVAPATH` | **Pass** (E2E verified) |
| 2 | Caste Certificate (SC / ST / OBC) | Explains separate SC/ST vs OBC Non-Creamy Layer workflows without mixing rules | **Pass** (E2E verified) |
| 3 | Driving Licence | Explains age thresholds (`16+`, `18+`, `20+`), LL 30-day rule, and conditional Form 1A | **Pass** (E2E verified) |
| 4 | Unrelated Question | Sets `isRelevantToGovernmentServices: false` and `recommendedServiceId: null`; responds honestly without inventing services | **Pass** (E2E verified) |
| 5 | Unverified State (e.g. Maharashtra) | Displays `Knowledge Status: Unavailable` and `Coverage Coming Soon – Requirements are being verified.` honestly | **Pass** (E2E verified) |
| 6 | PII Protection & Missing Key Handling | Blocks Aadhaar/PAN/Passport numbers (`HTTP 400`); returns honest `503 GEMINI_NOT_CONFIGURED` banner when `MY_GEMINI_API_KEY` is unset (no fake AI fallback) | **Pass** (Live HTTP + Playwright verified) |
