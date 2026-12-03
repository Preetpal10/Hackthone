# SevaPath — Citizen Service Pathfinder

SevaPath is a privacy-first React + TypeScript citizen guidance application helping applicants identify document requirements, avoid common submission mistakes, and follow step-by-step official workflows for five core Indian citizen services:

1. **Income Certificate** (Himachal Pradesh verified via [HimSeva](https://himseva.hp.gov.in/))
2. **Caste Certificate — SC / ST / OBC** (Himachal Pradesh verified via [HimSeva](https://himseva.hp.gov.in/))
3. **PAN Card** (Fresh PAN, Correction, Reprint, Eligible Instant e-PAN via [Income Tax India](https://www.incometax.gov.in/))
4. **Driving Licence** (Learner Licence, Permanent DL, Renewal, Duplicate via [Sarathi Parivahan](https://sarathi.parivahan.gov.in/) & [HP Transport](https://himachal.nic.in/transport/))
5. **Passport** (Fresh, Re-issue, Adult, Minor, Normal, Tatkaal via [Passport Seva](https://www.passportindia.gov.in/) & RPO Shimla for Himachal Pradesh)

---

## Key Architecture & Principles

- **18 Implemented React Screens**: Home, Citizen Profile, Document Vault, Explore Services, State Selection (28 States & 8 UTs), District Selection (12 verified districts for Himachal Pradesh), Service Details, Smart Questionnaire, Answer Review, Early Mistake Finder (Application Health Check), Personalized Results Dashboard, Document Checklist, Warning Centre, Application Roadmap, My Applications Dashboard, Printable Summary Sheet, How It Works, and Document Assistant Info.
- **Verified Demo Coverage vs Honest Unverified States**: Himachal Pradesh is verified across all 12 districts. Non-verified states and Union Territories explicitly show `"Location available. Service requirements not yet verified."` without generating placeholder districts or unverified rules.
- **Privacy-First Local Persistence**: Never asks for Aadhaar, PAN, or Passport numbers — tracks document availability only, with schema-versioned `localStorage` persistence (`sevapath_workspace_v3`).
- **Transparent Fees & Verification Status**: Distinguishes government/portal fees from optional service-centre facilitation charges and marks variable portal fees honestly (`Officially verified`, `Variable; check official portal`, or `Not verified`).

---

## Running in VS Code

### Option 1: Full Interactive React App (Recommended)
1. Open this folder in **VS Code**.
2. Open the integrated terminal (`Ctrl+\``) and run:
   ```bash
   npm install
   npm run dev
   ```
   *(Or press **`F5`** in VS Code to launch Chrome/Edge automatically via `.vscode/launch.json`.)*
3. Open `http://localhost:3000` in your browser. All 18 pages are linked via `#/<route>` navigation (`#/home`, `#/explore`, `#/profile`, `#/documents`, `#/mistake-finder`, `#/results`, `#/roadmap`, etc.).

### Option 2: Static HTML Design Mockups (Live Server)
If you want to preview the 14 standalone HTML mockups using the **Live Server** VS Code extension, open `design/Homepage.html` and click **Go Live** — all 14 HTML screens in `design/` are linked together cleanly.

### Verification Commands
```bash
npm run lint    # Runs tsc --noEmit
npm run build   # Builds production bundle into dist/
```

---

## Project Documentation

- `PROJECT_AUDIT.md` — Complete pre-edit technical, UX, state-management, and data audit.
- `SERVICE_DATA_SOURCES.md` — Official government URLs, verification status matrix, and verified Himachal Pradesh district mapping.
- `TEST_REPORT.md` — Results from TypeScript type-checking, Vite production build, logic assertions, and headless Chromium E2E & responsive verification.
