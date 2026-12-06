# PPM Compass — SDLC & Release Management Specification

**Document Code:** `SDLC-SPEC-P365-v1.9.2`  
**Solution Package:** `ppm-compass-360.sppkg` (`ppm-portfolio-management`)  
**Application Identity (Internal):** Portfolio365 (product name since v1.8.3: PPM Compass)  
**Version:** `1.9.2` (package `1.9.2.0`, released 2026-12-06)  
**Audience:** IT Quality Assurance, Enterprise Architecture, Vendor Management, Engineering Leads  
**Purpose:** Provide comprehensive documentation of engineering standards, build toolchain rigor, automated testing suites, deterministic packaging, and complete release history through v1.9.2.

---

## 1. Engineering Principles & Governance

Portfolio365 is developed and maintained under strict software engineering disciplines designed to ensure enterprise reliability, reproducibility, and security.

### 1.1 Single Source of Truth
- All source code, build scripts, provisioning templates, tests, and documentation are maintained in a unified Git repository: `ppm-portfolio-management`.
- Branching follows a structured workflow: feature and migration spikes are developed in dedicated branches (e.g., `migration/gulp-to-heft`), tested side-by-side in sandbox tenants, and merged into `main` only after full regression verification.

### 1.2 Documentation as Code Discipline
- All operational runbooks, architecture specifications, schema maps, and version logs live directly within the repository under `/docs`.
- **The Zero-Drift Rule:** No architectural change, schema addition, or feature modification is considered complete until the corresponding documentation has been updated in the exact same commit.

### 1.3 Versioning Scheme
- **Since v1.1.0:** the public version is `MAJOR.MINOR.PATCH` (e.g. `1.9.2`). New features raise MINOR, fixes raise PATCH.
- The SharePoint package uses the same number plus a fourth digit (`1.9.2.0`). The fourth digit is used only for an emergency re-release of the same version (e.g. `1.9.0.1`, `1.9.0.2`).
- **Before v1.1.0:** a four-part `Major.Minor.Patch.Build` number was raised with every build (`1.0.0.1` through `1.0.4.0`).
- The version is synchronized across all system touchpoints:
  1. `config/package-solution.json` (`solution.version`)
  2. `config/generate-app-version.js` (generates the build ID and runtime constants)
  3. Git release tags (`v1.9.2`)
  4. In-app About panel (version, release date and build ID generated at compile time)

---

## 2. Build Toolchain & Compiler Infrastructure

In release `v1.0.0.29`, the engineering pipeline completed a comprehensive modernization from legacy Gulp/Webpack 4 tooling to Microsoft's modern RushStack Heft toolchain.

### 2.1 Core Toolchain Specifications

| Toolchain Component | Version | Role & Function |
|---|---|---|
| **Runtime Environment** | Node.js `>=22.22.2 < 23.0.0` (LTS v22) | Modern, secure execution environment with active LTS security patching. |
| **SharePoint Framework** | SPFx `1.23.2` | Latest enterprise SPFx framework with native modern page integration. |
| **Build Orchestrator** | RushStack Heft `1.2.17` (`@rushstack/heft`) | High-performance, deterministic enterprise build rig created by Microsoft. |
| **SPFx Build Rig** | `@microsoft/spfx-web-build-rig` `1.23.2` | Standard Microsoft build rig profiles for SPFx Web Parts. |
| **Module Bundler** | Webpack `5.111.1` | Tree-shaking, deterministic chunk hashing, and lazy-loading code splitting. |
| **TypeScript Compiler** | TypeScript `~5.8.0` | Strict static type checking and ES-compatible transpilation. |
| **Static Code Analysis** | ESLint `9.37.0` (Flat Config) | Enterprise static analysis with `@microsoft/eslint-plugin-spfx`. |
| **Unit Testing Rig** | Jest `30.4.2` + `ts-jest` `29.4.4` | Fast, isolated TypeScript unit test execution with zero sandbox pollution. |

### 2.2 Deterministic Packaging & Overrides
To eliminate dependency resolution conflicts, `package.json` enforces strict overrides:
```json
{
  "overrides": {
    "jest-resolve": "30.4.1",
    "@rushstack/heft": "1.2.17",
    "image-size": "2.0.4",
    "dompurify": "3.4.17"
  }
}
```
`dompurify` is pinned to the fixed version since v1.8.2 (it is a dependency of the PDF library and is not part of the delivered package). This guarantees that clean-slate installs via `npm ci` produce byte-for-byte identical build artifacts across different developer and CI/CD environments.

---

## 3. Automated Quality Assurance & Unit Testing

Portfolio365 is backed by an automated unit test suite executed via Jest and `ts-jest`. As of release `v1.9.2`, the suite runs **937 automated unit tests across 102 test suites, all passing**. Every release build runs the full suite before packaging.

```
Test Suites: 102 passed, 102 total
Tests:       937 passed, 937 total
```

### 3.1 Test Coverage by Area

Test files live in `test/`. Files named after a version (e.g. `v192.test.ts`, `riskNumbers.v191.test.ts`) hold the cases added with that release.

| Area | Example test files | Critical functional coverage |
|---|---|---|
| **Data access & scale** | `PpmDataService.choicesCache.test.ts`, `pagingUtils.test.ts`, `queryShape.test.ts`, `readMonthWindows.test.ts`, `listProbe.test.ts` | SharePoint query shape, 5,000-item threshold safety, Id-cursor paging, choice caching, start-up list checks. |
| **Security & permissions** | `securityModel.v110.test.ts`, `securityGrantMatch.v110.test.ts`, `siteModel.v110.test.ts`, `urlSafety.test.ts`, `identity.test.ts` | Communication-site permission model, Security & Permissions checks, link and image URL allow-list, reliable person matching. |
| **Licensing** | `ppmLicenseService.test.ts`, `licenseRequest.test.ts` | Signed licence key validation, site/tenant scope, expiry, write gate, licence request e-mail. |
| **Concurrency & integrity** | `staleItem.test.ts`, `approvalIntegrity.test.ts`, `choiceLocks.test.ts`, `setupRules.test.ts` | Refusing to overwrite newer saves, approval integrity, locked choice values, Setup rules. |
| **Health, ratings & attention** | `projectHealth.test.ts`, `ragUtils.test.ts`, `ragEvidence.test.ts`, `ragGuide.v191.test.ts`, `attention.test.ts`, `riskIssueRules.test.ts` | Health radar scoring, suggested ratings, rating guide, attention marks, Active Blockers rules. |
| **Portfolio figures** | `portfolioKpiLayout.test.ts`, `burnYear.test.ts`, `financeHistory.test.ts`, `financeImport.v191.test.ts`, `overviewStats.test.ts` | KPI tiles, Financial Burn by year, finance history and import. |
| **Schedule & milestones** | `phaseGatePlan.v191.test.ts`, `milestoneSort.test.ts`, `baselineLog.test.ts`, `mtaLayout.test.ts`, `timelineLayout.test.ts`, `timelineIcons.test.ts` | Phase gates, re-baselining, Milestone Trend Analysis, timeline layout and export icons. |
| **Resources** | `allocationYearly.test.ts`, `allocationFreeze.v170.test.ts`, `resourceChecks.v171.test.ts`, `myAllocations.v191.test.ts` | Yearly allocations, frozen actuals, over-booking checks, My allocations. |
| **Imports & exports** | `itemImport.test.ts`, `itemUpdate.v191.test.ts`, `projectImport.test.ts`, `exportEngine.v160.test.ts`, `exportPortfolio.v160.test.ts`, `excelHistory.v160.test.ts` | Paste and Excel imports with old → new review, PowerPoint/PDF/Excel export engines. |
| **Strategy** | `strategyModel.v130.test.ts`, `strategyFlowLayout.v150.test.ts`, `strategyStory.v150.test.ts`, `strategy.v180.test.ts` | Strategy model, flow layout, executive story, cross-portfolio links. |
| **Accessibility & language** | `contrast.v191.test.ts`, `fieldErrors.v191.test.ts`, `tableSort.test.ts`, `i18n.v120.test.ts`, `dateFormat.test.ts` | Colour contrast pairs, field-linked form errors, keyboard-sortable tables, translations, date formats. |

---

## 4. Release Packaging & Verification Protocol

### 4.1 Clean-Room Build Procedure
To eliminate residual or contaminated build artifacts, all production packages are generated via a strict clean-room sequence:

```bash
# 1. Clean prior build artifacts (dist, lib, lib-commonjs, temp, release, sharepoint/solution/debug)
#    Since v1.0.1.13 this also runs automatically before build:ship and package-solution.
npm run clean:build-output

# 2. Deterministic clean dependency install
npm ci

# 3. Execute all unit test suites
npm run test:unit

# 4. Compile production bundles with version injection
npm run build:ship

# 5. Package SharePoint solution
npm run package-solution
```

### 4.2 Package Verification Baseline
Every production release is checked before deployment:
- **Release baseline (v1.9.2.0):** 41 archive entries, 933,678 bytes. Each release's size and entry count are recorded and compared with the previous release.
- **Hashed assets only:** every JavaScript file in the package is hashed and identical to the build output (`release/assets`); unhashed or duplicate files indicate stale build output and are rejected.
- **No outside addresses:** since v1.9.0.2 the package is checked to contain no address of an outside server.
- **Live check:** the candidate package is installed on a test site and its About panel (version, release date, build ID) is verified before release.

---

## 5. Chronological Version History (v1.0.0.1 through v1.9.2)

Below is the chronological change log of each engineering release, newest first. The user-facing release notes are published at https://ppmcompass.com/release-notes/.

### Version 1.9.2 (2026-12-06, package 1.9.2.0)
- **No Setup run:** no new lists or columns. One new setting, *Estimate at Completion* (on by default).
- **Flip Through:** All Projects and My Projects open their projects one after the other in list order (Previous/Next bar, arrow keys, Esc); the next project is preloaded in the background.
- **Simple Text Formatting:** `- ` bullets, `**bold**` and `*italic*` in long text fields (`utils/richText.ts`), rendered in the app, PowerPoint and PDF; tables and Excel show clean text, and the Risks sheet keeps the marks for *Update from Excel*.
- **Export Polish:** priority on one-pagers and in the portfolio overview, report month in the title band, the app's milestone icons on the export timeline (sized so they never overlap), key-figure cards, optional Resources card, PDF stand-ins for symbols the PDF fonts can't draw.
- **Portfolio Figures:** Financial Burn leads with the year's actual against the year's latest estimate, with the Finance import months in the title; Active Blockers shows what it counts.
- **Access Fix:** unlocking a submitted status report is limited to the PPM team, Site Owners and project editors (editors only until the due date).
- **Accessibility:** the six findings of the v1.9.1 live check fixed (contrast of four texts, accessible names for the *show on timeline* checkboxes and the sponsor note box).
- **Bundle:** Fluent UI removed; six report screens load on first use. Start bundle about 1.65 MB → 1.40 MB (403 → 352 KB gzipped).
- **Verification:** 937 unit tests passing, `build:ship` clean, package 933,678 bytes / 41 entries, no outside server address in the package.

### Version 1.9.1 (2026-11-30, package 1.9.1.0)
- **Setup run required:** numbers existing risks and issues and adds the risk title, project focus and sponsor "seen" columns.
- **Risk Numbers & Titles**, **Update from Excel** with an old → new review before saving, **Create Phase Gates** with dates, **Project Focus**, **Reports Due per Reporting Period**, **My Allocations**, **Rating Guide**, sponsor **Mark as Seen**.
- **Optional Write Access (off by default):** portfolio owners may import Finance figures (only with edit rights on the Finance list); team members may maintain their own allocation (Site Visitors get *Contribute without delete* on two lists after *Security & Permissions → Apply*).
- **Accessibility (WCAG 2.2 AA work):** field-linked form errors, keyboard-sortable tables, contrast checks with every build; live check on 22 screens.
- **Security Test:** browser security test passed (7 checks): no calls outside the site, script input always shown as text, `javascript:` links refused, no tokens in browser storage, no third-party scripts.

### Versions 1.9.0 – 1.9.0.2 (2026-11-16 – 2026-11-17)
- **Setup run required** (optional columns: change request recipient, estimate at completion, lessons learned, Finance portfolio, report keys).
- **Features:** forms open on the right, browser Back/Forward, *Needs you*, suggested ratings, estimate at completion, Present mode, paste from Excel, change request *Send to*, one project lifecycle, lessons learned, sortable tables, team allocation.
- **Integrity:** saving refuses to overwrite a change someone else saved in the meantime; an invalid licence key no longer keeps editing open after the trial.
- **Performance:** Site Owner Tools and paste imports load on demand (main bundle 1,777 → 1,535 KB).
- **1.9.0.1:** start-up check no longer reports reachable lists as missing.
- **1.9.0.2:** the PDF library's unused loader for an outside viewer removed; the package contains no address of an outside server.

### Versions 1.8.3 – 1.8.3.4 (2026-11-07 – 2026-11-11)
- **No Setup run** from 1.8.2. Product renamed **PPM Compass**.
- **Attention Marks:** items that need attention are marked with a symbol and border, readable without colour, with the same rules on every screen.
- **Figures by Year**, closing date as a milestone, next milestone on project cards, My Projects for team members, optional currency setting, Finance import list template.
- **1.8.3.4:** marketplace validation fixes.

### Version 1.8.2 (2026-11-06)
- **Setup run required** (one column on Projects, one on Finance).
- **Security Hardening:** DOMPurify pinned to the fixed 3.4.17 (never part of the delivered package); apostrophes escaped in the last unescaped query; project links and images restricted to an allow-list (no SVG images); readable SharePoint save errors. Dependency scan of production dependencies: 0 critical, 0 high; code review found no exploitable XSS or injection path; penetration test report available.
- **Features:** separate project state and health, Overdue/Past due milestones, milestone re-baselining, Approvals page (change request approval in the app, off by default), column chooser, financial figures over time.

### Versions 1.8.0 – 1.8.1 (2026-10-05)
- **1.8.0:** strategy figures across the whole portfolio, contributions to another portfolio's strategy, person view from the Heatmap.
- **1.8.1:** hardening round (B1–B8); correct dates in SharePoint's own list views on US sites.

### Versions 1.7.0 – 1.7.4 (2026-10-04)
- **1.7.0:** team allocations become final with each status report (frozen actuals and plan baseline); Setup run required.
- **1.7.1:** over-booking warnings, bookings per person, allocation checks on the Team tab, effort per objective.
- **1.7.2 – 1.7.3:** fixes from tenant testing; site presets removed.
- **1.7.4:** update notice instead of a Setup request when nothing new needs creating.

### Versions 1.6.0 – 1.6.1 (2026-10-03 – 2026-10-04)
- **1.6.0:** export designer with own look and presets, portfolio pack, RAG trend arrows, full-history Excel export, executive story export.
- **1.6.1:** setting for who may export; switched-off modules are left out of exports.

### Versions 1.5.0 – 1.5.1 (2026-10-02 – 2026-10-03)
- **1.5.0:** Strategy Flow and Executive story, strategy filters, assessment history with comments, People & access in Site Owner Tools.
- **1.5.1:** usage list no longer re-created.

### Versions 1.4.0 – 1.4.2 (2026-09-29 – 2026-10-01)
- **1.4.0:** Strategy → Maintain, archived projects (read-only), schedule check for end dates and milestones.
- **1.4.1:** optional Security page step *Switch Members to Read*: Members keep editing PPM data through the lists' own permissions but can no longer change pages, navigation or other site content.
- **1.4.2:** usage statistics list retired; package renamed.

### Versions 1.3.0 – 1.3.2 (2026-09-28 – 2026-09-29)
- **1.3.0:** optional Strategy module: strategy map, strategic fit per project, coverage.
- **1.3.1:** one language and one number format per screen.
- **1.3.2:** fixes from the member-role review.

### Version 1.2.0 (2026-09-27)
- **Multi-Language UI:** German (Switzerland) added; default language set by the Site Owner.

### Versions 1.1.0 – 1.1.1 (2026-09-27)
- **Permission Model:** dedicated communication site; Site Members edit, Site Visitors read, only Site Owners delete. No custom groups and no automatic membership; Setup refuses to start on a team site; Teams tab removed.
- **Settings Page** for Site Owners, locked choice values, 5-minute cache with a Refresh button, project number locked after creation, new version numbering (see 1.3).
- **1.1.1:** Milestone Trend upgrade, find people by name, Site Owner Tools, build ID in the About panel.

### Version 1.0.4.0 (2026-09-25)
- **Yearly Allocations:** team allocations stored far more compactly; build date in the About panel; query guards. Setup run required.

### Versions 1.0.3.0 – 1.0.3.9 (2026-09-24 – 2026-09-25)
- **1.0.3.0 – 1.0.3.1:** lighter queries (closed projects skipped on the server), page-level Portfolio selector, global *New Project*, text size control, Visitor save fix.
- **1.0.3.2:** Project Health Radar, Decision Log (optional), estimated cost on risks and issues.
- **1.0.3.3 – 1.0.3.9:** Milestone Trend Analysis, compact Security & Permissions table, project PDF one-pager, Status Reports can't be for a future month.

### Versions 1.0.2.0 – 1.0.2.3 (to 2026-09-21)
- Consolidated release: My Projects hides closed projects by default; health-tile segment filters; "Portfolio" renamed "All Projects"; All Milestones Deep Dive throttling fixed (1.0.2.1); Deep Dive layout polish.

### Versions 1.0.1.14 – 1.0.1.21 (September 2026)
- **My Portfolio & Risk Matrix:** colour-coding, faster load, Severity Summary also on All Risks & Issues (1.0.1.14).
- **Scale Fixes:** request-length fix at large portfolio scope (1.0.1.15), List View Threshold fix on All Risks & Issues (1.0.1.16), server-side filters and indexed Category/Rating/Type/Event Type/Forecast Date columns with an index warning (1.0.1.17 – 1.0.1.18).
- **Views:** health cards on My Projects (1.0.1.19), Overview/Deep Dive split for All Milestones and All Risks & Issues (1.0.1.20), Deep Dive loading fix (1.0.1.21).

### Version 1.0.1.13 (2026-09-19)
- **Direct 🔗 Share Link on Project Detail (Built):** Added a dedicated Share button on the Project Detail tab bar row that copies a verified deep link (`?project=<ProjectNumber>&tab=<tab>`) to clipboard via `navigator.clipboard`. Widened accepted tab parameters to all 7 tabs (`overview`, `history`, `milestones`, `crs`, `risks`, `financials`, `team`).
- **Interactive 3×3 Risk & Issue Matrix (Built):** Standalone 3×3 probability-impact grid (Low/Medium/High) displaying cell count density colored by worst severity rating, with instant click-to-filter drill-down into the risk register. Built via pure mathematical layout (`riskMatrixLayout.ts`) without external dependencies. Integrated at project level (`PpmRisksTab`) and portfolio level (`PpmAnalytics`).
- **Dedicated "My Portfolio" KPI Page (Built):** New dashboard screen (`PpmPortfolioManagerKpi`) gated on the existing Portfolio Ownership model (`getPortfoliosOwnedByCurrentUser()`). Features 5 interactive KPI tiles (RAG Health, On-Time Health, Financial Burn with data-gap indicators, Active High/Critical Blockers, Phase Overview) with swap-in drill-down detail panels, plus secondary compliance and milestone cards and master roster.
- **Dead-Weight Bundle Optimization (Built):** Reintroduction of `webpack.IgnorePlugin` via the Heft `webpack-patch` mechanism to exclude `dompurify` and `html2canvas` dynamic imports pulled by `jspdf`, reducing `.sppkg` package size by ~228 KB (~37%).
- **Date Calculation & Export Hardening (Built):** Clamped `effectiveMilestoneStatus()` against future-dated status reports; aligned `exportDataBuilder.ts` to strictly filter by `StatusLocked` reports.
- **Automated Preship Hygiene (Built):** Automated clean-script (`clean:build-output`) purging `dist`, `lib`, `lib-commonjs`, `temp`, `release` and `sharepoint/solution/debug` before each production build.

### Version 1.0.1.12 (2026-09-18)
- **License Write-Gate Enforcement:** Activated the offline licensing `writeBlocked` flag across all create, edit, and delete operations.
- **Zero-Lockout Carve-Out:** Unconditionally preserved all read-only access and Excel, PDF, and PPTX export functions regardless of license state.
- **6-Color Milestone Status Legend:** Expanded milestone status coloring to a full 6-item set (Completed green, On Track teal, Delayed amber/red, Not Started grey, Lapsed-Forecast red, Cancelled with strike-through).
- **CR Metadata Surfacing:** Extended Change Request Category and Requested By into Global Search and executive exports.
- **Security & Permissions Automation:** Shipped automated "Apply" actions in Site Owner Tools (`applySearchHidden` and `applyBrokenInheritance`).

### Version 1.0.1.11 (2026-09-17)
- **Phase-Gate Header Redesign:** Streamlined the phase-gate progress strip inline with the Milestones tab header.
- **Milestone Gate Creation Hardening:** Restricted Gate-type milestone creation exclusively to the automated "✨ Create Phase Gate Milestones" engine.

### Version 1.0.1.10 (2026-09-16)
- **Portfolio Filter Pagination Fix:** Resolved a data-fetching edge case on All Milestones and Risks where newly added projects required multiple pagination clicks.
- **Timeline Label Crowding:** Added adaptive label clipping to prevent overlap on high-density project schedules.
- **Phase-Gate Progress Strip:** Introduced an interactive phase-gate status ribbon on the project overview.

### Version 1.0.1.9 (2026-09-15)
- **Pagination Deduplication:** Implemented monotonic Id-cursor pagination on large datasets to guarantee zero duplicate rows across page boundaries.
- **Role-Gated Full Excel Export:** Gated the full-dataset Excel export to Site Owners, Portfolio Owners, and assigned Project roles.
- **Status Report Milestone Deltas:** Added date-accuracy badges and variance deltas to the Status Report review table.

### Version 1.0.1.8 (2026-09-13)
- **Financials Unique-Key Setup Fix:** Hardened initial provisioning on fresh tenants for the Financials list.
- **Health Check Results Split:** Reorganized Setup results into separate Notes and Warnings panels with direct guidance.
- **Portfolio List Synchronization:** Closed a synchronization gap between live project choices and `PPM_CFG_Portfolios`.
- **Team Tab Concurrency Guard:** Resolved a race condition during Person field resolution on the Team allocation tab.

### Version 1.0.1.7 (2026-09-10)
- **Offline Cryptographic Licensing (Round 1):** Introduced ECDSA P-256 token verification, License tab in Site Owner Tools, and status banners.
- **Site Owner "View as" Role Switcher:** Added safe client-side role preview for Site Owners to verify Visitor experiences.
- **Milestone Date Picker Accuracy:** Added support for Week, Month, and Quarter accuracy pickers alongside exact dates.
- **Projects Version Limit:** Tripled the SharePoint version history retention limit on `PPM_APP_Projects` to 300 versions.

### Version 1.0.1.6 (2026-09-08)
- **Schema Hardening & Project Number Denormalization:** Denormalized `ProjectNumber` as a plain-text `PNr` field across six child lists to survive parent item deletion.
- **Person Snapshot Retirement:** Converted historical Monthly Status person/lookup snapshots to plain-text email/name fields to ensure reports never fail if an employee leaves the tenant.
- **Draft Status Report Resume:** Configured "+ New Status Report" to automatically resume an existing in-progress draft.

### Version 1.0.1.5 (2026-09-05)
- **21-Point Tenant Onboarding Hardening:** Enforced `ProjectNumber` uniqueness server-side; created default view configurations on new lists.
- **Required RAG Reason:** Added a mandatory `RAGReason` field whenever a project is assessed as Yellow or Red.
- **Heatmap Enhancements:** Added Function flyouts, collapsible department groups, and dedicated Excel export for resource managers.
- **Dynamic Build Versioning:** Replaced hand-coded version strings with dynamic build-time generation.

### Version 1.0.1.4 (2026-09-03)
- **Site Owner Tools Shell:** Unified Setup, Security & Permissions reporting, and Choice List Administration under a single tabbed administrative console.
- **In-App Choice List Manager:** Added administrative tooling to add, reorder, and retire choice values with active-use guardrails.

### Version 1.0.1.3 (2026-09-02)
- **CR Lifecycle Lock:** Widened Change Request locking to Submitted, Approved, Rejected, and Deferred states.
- **Standardized Error Handling:** Rolled out the shared `PpmErrorNotice` component across all 15 screens and forms.
- **Tenant Information Diagnostics:** Added tenant, site, and web GUID inspection panel on the health-check screen.

### Version 1.0.1.2 (2026-09-01)
- **Portfolio Ownership & Governance:** Introduced `PPM_CFG_Portfolios` supporting Portfolio Owners, Deputies, and per-portfolio reporting cadences.
- **Navigation Reorganization:** Re-ordered primary navigation to prioritize My Projects, Search, and Portfolio.

### Version 1.0.1.1 (2026-08-30)
- **Deep Linking URL Scheme:** Added cold-start URL deep linking (`?project=<Nr>&tab=<tab>`) for Power Automate approval emails.

### Version 1.0.1.0 (2026-08-28)
- **Cross-Screen Portfolio Filter:** Introduced unified, `localStorage`-persisted portfolio multi-selection across all portfolio views.
- **Reports Navigation Group:** Grouped Milestones, Risks, Analytics, and Heatmaps under a clean "Reports ▾" dropdown.

### Version 1.0.0.30 (2026-08-27)
- **Approved CR Absolute Lock:** Removed the administrative unlock override on Approved Change Requests per enterprise compliance standards.
- **Auto-Capture Requester:** Automatically captured the authenticated user identity on Change Request creation.

### Version 1.0.0.29 (2026-08-26)
- **Heft Toolchain Migration:** Upgraded build infrastructure from Gulp/SPFx 1.21.1 to RushStack Heft / SPFx 1.23.2 and Webpack 5.

### Version 1.0.0.28 (2026-08-24)
- **Settings Synchronization:** Automated validation and backfill for all `PPM_CFG_AppSettings` configuration keys on Setup.
- **Project Type Onboarding Customization:** Enabled custom Project Type code initialization during first-run provisioning.

### Version 1.0.0.27 (2026-08-22)
- **Application Error Boundary:** Added top-level React Error Boundary preventing UI crashes from blanking the entire host page.
- **Storage Retention Quotas:** Configured automated `MajorVersionLimit: 100` on all SharePoint lists.
- **Resource Management Module Toggle:** Enabled Site Owners to enable or disable resourcing features without data loss.

### Version 1.0.0.26 (2026-08-19)
- **5,000 List View Threshold Hardening:** Replaced unsafe negative OData queries with positive seekable filters; implemented Id-cursor paging.
- **Health Bands:** Added list row-count health bands (🟢/🟡/🔴) on administrative screens.

### Version 1.0.0.25 (2026-08-17)
- **CR Register Redesign:** Introduced collapsible row chevrons protecting sensitive CR comments from unauthorized viewers.
- **Dependency Tree Normalization:** Resolved npm dependency shadowing with explicit package overrides.

### Version 1.0.0.24 (2026-08-15)
- **Change Request Approval Fields:** Added Category, Requested By, and Approver Comments fields.
- **Wizard In-Line Editing:** Added modal dialogs inside the Status Report wizard to edit Milestones and Risks in-stride.

### Version 1.0.0.23 (2026-08-13)
- **Priority Simplification:** Converted Priority from a complex lookup to an optional text field, eliminating external registry failure points.

### Versions 1.0.0.1 through 1.0.0.22 (2026-07-01 – 2026-08-10)
- Initial core architecture, SPFx component foundations, PnPjs data services, RAG scoring engines, timeline Gantt renderers, financial bar charts, PowerPoint/PDF/Excel export engines, optimistic locking, and baseline sandbox testing.
