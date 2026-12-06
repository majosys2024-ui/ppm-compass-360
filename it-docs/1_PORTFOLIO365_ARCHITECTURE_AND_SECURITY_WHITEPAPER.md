# PPM Compass — Architecture, Data Flow, and Enterprise Security Whitepaper

**Document Classification:** Internal Technical Evaluation & InfoSec Clearance  
**Solution Package:** `ppm-compass-360.sppkg` (solution ID `c18191ca-ceb4-47f6-8999-599bdd8bfde1`)  
**Product:** PPM Compass (internal name: Portfolio365)  
**Version:** `1.9.2` (package `1.9.2.0`, released 2026-12-06) — SPFx `1.23.2` | React `17.0.1` | Webpack `5.111.1` | TypeScript `5.8`  
**Date:** December 2026  
**Target Audience:** Enterprise Architects, Chief Information Security Officers (CISOs), SecOps Engineers, SharePoint Administrators, and IT Governance Teams  

---

## Executive Summary

**PPM Compass** is a single-tier SharePoint Framework (SPFx) client-side application that delivers Project Portfolio Management (PPM) inside an organization's existing Microsoft 365 tenant.

From an enterprise security and risk perspective, PPM Compass has a distinctive architectural profile:
1. **No External Infrastructure:** no vendor back-end servers, no cloud databases, no external APIs and no third-party software-as-a-service (SaaS) dependencies. There is no service account and no app registration.
2. **No Telemetry, No Data Sent Out by the App:** the application contains no tracking, analytics or crash-reporting code. The only host it calls is the SharePoint site it is installed on. Two links reach outside, and only when a user clicks them: the vendor's release notes page and, for Site Owners during the trial, a *Request licence* e-mail that opens in the user's own mail program.
3. **Customer Data Residency:** all project data, budgets, risk registers, milestones, status reports, change requests and allocations live in standard SharePoint Online lists on the customer's site. The only way data leaves SharePoint is an Excel, PowerPoint or PDF export that a user saves to their own device.
4. **SharePoint Is the Security Boundary:** PPM Compass runs on a dedicated communication site with SharePoint's standard groups. Site Members create and edit PPM data but cannot delete it; Site Visitors read; only Site Owners delete. The app can never do more than the signed-in user can already do in SharePoint.
5. **Search & Microsoft 365 Copilot Controls:** a Site Owner can hide the PPM lists from Site Contents and exclude them from the search index (`Hidden` + `NoCrawl`).
6. **Offline Licensing with No Data Lockout:** the licence key is a signed token verified in the browser; no licence server is contacted. When a trial or licence ends, the app becomes read-only: all data stays readable and exportable.

---

## 1. System Architecture & Topology

### 1.1 Single-Tier Client-Side Execution

PPM Compass is compiled into one SPFx web part (`PpmPortfolioWebPart`, hosts: SharePoint web part and SharePoint full page). When an authenticated user opens a SharePoint page that hosts it:
- The browser downloads the JavaScript assets from the tenant's own App Catalog (`HTTPS://SPCLIENTSIDEASSETLIBRARY/`). If the tenant has enabled Microsoft's Office 365 public CDN, SharePoint serves the same files from there instead.
- The application runs entirely in the browser. View routing, RAG scoring, health radar, timeline rendering, financial figures and exports run on the client.
- All reads and writes go to the same SharePoint site through the SharePoint Online REST API (`/_api/web/...`), using the PnPjs library (`@pnp/sp` 4.20.0).
- Report screens (Strategy, Analytics, Heatmap, My Portfolio, All Milestones, All Risks & Issues), Site Owner Tools, imports and the export engines are separate files that load from the same App Catalog the first time they are opened.

```
+---------------------------------------------------------------------------------------------------+
|                                     CUSTOMER WORKSTATION                                          |
|  +---------------------------------------------------------------------------------------------+  |
|  |                                  Standard Web Browser                                       |  |
|  |  +---------------------------------------------------------------------------------------+  |  |
|  |  |                     PPM Compass Client-Side Runtime (React 17)                        |  |  |
|  |  |  [ UI Views & Forms ]    [ Health & RAG Engine ]   [ Offline Licence Validator ]      |  |  |
|  |  |  [ In-Browser Exports ]  [ Optimistic Concurrency (ETag / If-Match) ]                 |  |  |
|  |  |                            PnPjs v4 REST Client Layer                                 |  |  |
|  |  +-------------------------------------------+-------------------------------------------+  |  |
|  +----------------------------------------------|----------------------------------------------+  |
+-------------------------------------------------|-------------------------------------------------+
                                                  |  HTTPS, the user's own Microsoft 365 session
                                                  |  SharePoint Online REST, the host site only
                                                  v
+---------------------------------------------------------------------------------------------------+
|                                 MICROSOFT 365 TENANT BOUNDARY                                     |
|  +---------------------------------------------------------------------------------------------+  |
|  |                    Dedicated communication site (e.g. /sites/ppm)                           |  |
|  |  +-----------------------------+  +-----------------------------+  +----------------------+  |  |
|  |  |  Project data               |  |  Reporting & governance     |  |  Configuration       |  |  |
|  |  |  - PPM_APP_Projects         |  |  - PPM_APP_MonthlyStatus    |  |  - PPM_CFG_AppSettings|  |  |
|  |  |  - PPM_APP_Milestones       |  |  - PPM_APP_ChangeRequests   |  |  - PPM_CFG_Portfolios |  |  |
|  |  |  - PPM_APP_MilestoneSnapshots| |  - PPM_APP_Decisions        |  |  - PPM_CFG_ProjectType|  |  |
|  |  |  - PPM_APP_RisksIssues      |  |  - PPM_FIN_ProjectFinancials|  |    Phases             |  |  |
|  |  |  - PPM_APP_AllocationsYearly|  |  - PPM_APP_Strategy* (opt.) |  |                      |  |  |
|  |  |  - PPM_APP_PersonCapacity   |  |                             |  |                      |  |  |
|  |  +-----------------------------+  +-----------------------------+  +----------------------+  |  |
|  +---------------------------------------------------------------------------------------------+  |
+---------------------------------------------------------------------------------------------------+
                                                  |
                                                  X  <-- NO APP-INITIATED OUTBOUND TRAFFIC
                                                  |      (no connectors, no telemetry,
                                                  v       no licence server, no AI service)
+---------------------------------------------------------------------------------------------------+
|                                      PUBLIC INTERNET                                              |
|               [ External SaaS ]       [ Telemetry / Tracking ]       [ Licence Servers ]          |
|                   (NONE)                      (NONE)                       (NONE)                 |
+---------------------------------------------------------------------------------------------------+
```

**Precise scope of the "no outbound traffic" statement:** it describes the calls PPM Compass makes. SharePoint itself loads its own runtime, fonts and icons from Microsoft, as it does on every modern page.

### 1.2 Structural Isolation: No Power Platform / No Connectors

PPM Compass was deliberately built without the Power Platform attack surface:
- **No Premium Connectors:** no Power Apps per-user licences and no data gateways.
- **No Azure App Registrations:** no application credentials, client secrets or delegated OAuth scopes.
- **No Power Automate Runtime Dependency:** project lifecycle actions, validation rules, RAG roll-ups and locks run in the web part. Change request approval works in the app; an organization may add its own flow (for example, to notify the chosen approver by e-mail), but the app does not need one.

---

## 2. Authentication, Authorization & Identity Governance

### 2.1 Identity Context

PPM Compass has **no service account, daemon principal or background worker**. Every operation runs in the Microsoft Entra ID security context of the signed-in user:
- Users sign in to Microsoft 365 with the organization's Single Sign-On, MFA and Conditional Access policies.
- Requests to SharePoint use the browser's existing SharePoint session. The app never handles passwords, tokens or credentials.
- The package requests **no Web API permissions** (no `webApiPermissionRequests`): no Microsoft Graph, Exchange Online or third-party API scopes.

### 2.2 Permission Model: SharePoint Groups on a Dedicated Communication Site

Since v1.1.0, PPM Compass uses SharePoint's standard groups on a **dedicated communication site** (Setup refuses to start on a Microsoft 365 group team site). A communication site has plain Owners / Members / Visitors groups and no Microsoft 365 group, so giving someone edit rights does not also give them a Team, a mailbox or group files.

```
+---------------------------------------------------------------------------------------------------+
|                                    PPM COMPASS PERMISSION MODEL                                   |
+---------------------------------------------------------------------------------------------------+
|  Site Owners    Full Control. Run Setup, Settings, Security & Permissions, licence entry.         |
|                 The only role that can delete PPM data.                                           |
|                                                                                                   |
|  Site Members   "Contribute Without Delete" on the PPM lists: create and edit, never delete.      |
|                 Optional (v1.4.1): Members set to Read at site level, so they can no longer        |
|                 change pages, navigation or other site content; they keep editing PPM data        |
|                 through the lists' own permissions.                                               |
|                                                                                                   |
|  Site Visitors  Read. The Finance list can be hidden from Visitors (Settings).                    |
|                                                                                                   |
|  Config lists   Members and Visitors read; the optional PPM team group contributes.               |
+---------------------------------------------------------------------------------------------------+
```

**Applied in-app by a Site Owner:** Site Owner Tools → **Security & Permissions** checks every PPM list and, with **Apply**, breaks list inheritance where needed, adds the "Contribute Without Delete" permission level and sets the group levels. **People & access** lets Site Owners manage the site's groups without leaving the app (SharePoint REST, no Graph). Assigning a project role never changes anyone's access by itself; the forms warn when a chosen person can only read. The app never adds people to groups on its own.

**Optional settings that let more people write (both off by default, v1.9.1):**
- *Portfolio owners import Finance figures:* the app then writes the Finance list `PPM_FIN_ProjectFinancials`, but only for people the Site Owner has given edit rights on that list; *Apply* never grants those rights.
- *Own allocation:* *Apply* gives Site Visitors "Contribute Without Delete" on the yearly allocations list and the person capacity list only, so team members can maintain their own allocation, function and available time. The app limits them to their own rows; SharePoint does not, and version history records any direct edit.

**View As:** Site Owners can preview the app as a Site Visitor sees it. This is an in-browser preview only; it changes no permissions.

### 2.3 Application-Level Rules (Convenience, Not a Security Boundary)

On top of SharePoint permissions, PPM Compass applies business rules in the app. They hide or disable actions in the interface; **SharePoint permissions remain the security boundary**. A Member who edits through the SharePoint list UI or REST can change any item that SharePoint allows; version history and the Purview audit log show who did what.
- **Edit rights setting** (Settings → Access): everyone who can edit the site, the project's PL/deputy/sponsor, or *PL and deputy only* (sponsors then read their projects, mark items as seen and still decide change requests sent to them). Site Owners and the PPM team can always edit.
- **Portfolio owners and deputies** (configured in `PPM_CFG_Portfolios`) see the **My Portfolio** dashboard for their portfolios and may create and edit projects there, without Site Owner rights.
- **Record locking:**
  - *Closed projects:* milestones, risks and issues, change requests, status reports, team and quick links are locked; archived projects are read-only.
  - *Change requests:* submitted and decided requests are locked.
  - *Status reports:* lock on submission. Since v1.9.2, only the PPM team, Site Owners and people who may edit the project (project editors only until the due date) can unlock a report; everyone else can only view it.
- **Share Link:** copies a link that opens a project and tab directly (`?project=<ProjectNumber>&tab=<tab>`) using the browser's clipboard API. No URL shortener or redirect service is involved.

---

## 3. Data Governance, Isolation & Privacy

### 3.1 Interactive 3×3 Risk & Issue Matrix

- **Layout:** Likelihood × Impact (Low / Medium / High), from the existing SharePoint choice fields; no extra columns.
- **Client-side only:** implemented as pure layout logic (`riskMatrixLayout.ts`) without a charting library. Each cell shows a count, colour-coded by the worst rating present, and filters the risk register when clicked. The High / Medium / Low cards beside the matrix count open risks by matrix zone.
- **No extra requests:** at project level the matrix is computed from data already loaded; at portfolio level it uses the same indexed queries as the risk register.

### 3.2 Microsoft Search & Microsoft 365 Copilot Controls (`Hidden` / `NoCrawl`)

Search crawlers index content across the sites a user can open, and Microsoft 365 Copilot draws on that index. For portfolios with confidential plans, budgets or risks, a Site Owner can use **Security & Permissions** to hide each PPM list:
- The app sets SharePoint's own `Hidden = true` and `NoCrawl = true` on the list. It only ever turns these flags on; it never turns them off.
- **Result:** the list no longer appears in Site Contents and its rows are excluded from the search index, so they don't show up in enterprise search results.
- Access control is unchanged: people who can open the list still can. Hiding is a discoverability control, not a permission.

### 3.3 Concurrency Control & Data Integrity

Since v1.9, saves use **optimistic concurrency with SharePoint's ETag (`If-Match`)**:
- When a form opens, the item's version tag is kept.
- The save sends that tag; if someone else saved the item in the meantime, SharePoint refuses the write.
- The user sees a "changed since you opened it" message with a **Reload** button instead of silently overwriting the other person's change.
- One status report per project and month is enforced by a unique key in SharePoint (`StatusKey`), not only by the app.

### 3.4 SharePoint 5,000 List View Threshold

SharePoint Online refuses unindexed queries on lists with more than 5,000 items. PPM Compass is built for that limit:
1. **Indexes created by Setup** on every column the app filters or sorts by (project, status, reporting month, category, rating, type, forecast date and others).
2. **Positive filters:** queries use index-friendly `eq` / `or` clauses instead of negative operators.
3. **Id-cursor paging** (`Id gt {lastId}`) instead of offsets, so no rows are duplicated or skipped across pages.
4. **Bounded reads:** history and allocation screens read indexed month windows; SharePoint throttling is retried automatically.
5. **Read cap with a notice:** if a list is too large to load completely on a page, the app says so instead of showing incomplete totals silently.

### 3.5 Version History & Storage

Setup turns on list versioning with a major-version limit of **100** on every list and **300** on `PPM_APP_Projects`, the list every project keeps updating. This gives a long audit and rollback trail without unbounded storage growth.

### 3.6 Browser Storage

The app keeps UI preferences only in the browser's `localStorage` on the user's device (language, selected portfolios, filter presets, column widths, export presets, zoom). It sets no cookies of its own and uses no `sessionStorage` or IndexedDB. No project data is cached in browser storage.

---

## 4. Offline Cryptographic Licensing Architecture

### 4.1 Design

Enterprise IT teams routinely object to add-ins that call licensing servers. PPM Compass uses an **offline, signed licence key**:

```
+---------------------------------------------------------------------------------------------------+
|                                OFFLINE LICENCE KEY WORKFLOW                                       |
+---------------------------------------------------------------------------------------------------+
|  1. ISSUANCE (vendor, offline):                                                                   |
|     - Payload with the site or tenant ID, validity and licence details                            |
|     - Signed with the vendor's ECDSA P-256 private key (SHA-256); the private key never leaves     |
|       the vendor's secure storage                                                                 |
|                                                                                                   |
|  2. VALIDATION (customer browser):                                                                |
|     - A Site Owner pastes the key in Site Owner Tools -> License                                  |
|     - The key is stored in the site's own list PPM_CFG_AppSettings                                |
|     - The web part verifies the signature with the public key compiled into the package,          |
|       using the browser's Web Cryptography API (crypto.subtle.verify)                             |
|     - Scope check: does the key match this site or this tenant?                                   |
|     - Expiry check, using the server's date as the lower bound for "now"                          |
|                                                                                                   |
|  3. NO NETWORK CALLS: no licence server, no activation endpoint, no telemetry.                     |
+---------------------------------------------------------------------------------------------------+
```

Since v1.8.1 the check also runs in the data layer before writes, and the licence module is obfuscated in release builds. A check that runs in a browser can still be patched by a determined user; the licence agreement covers this.

**Requesting a licence:** during the trial, Site Owners see a *Request licence* button. It opens the user's own mail program with a pre-filled e-mail (site URL, site ID, tenant ID, app version). The app sends nothing; the user decides whether to send the e-mail.

### 4.2 No Data Lockout

- When a trial or licence ends, the app sets `writeBlocked`: creating, editing and deleting are disabled with a clear notice.
- **Reading, dashboards, analytics and exports stay available.** Customers can always view their portfolio and export it to Excel, PDF or PowerPoint (subject to the site's own *who may export* setting).
- The data is never changed, moved or locked away. It stays in standard SharePoint lists and remains usable with SharePoint, Excel or Power BI even without the app.

---

## 5. Client-Side Export Architecture & Privacy

All exports are built **in the browser** and saved to the user's device. No document is sent to a server or conversion service.

| Export Format | Library | How it works | Notes |
|---|---|---|---|
| **Excel (`.xlsx`)** | `xlsx` (SheetJS 0.20.3) | Workbook assembled in memory and downloaded as a file. | The library is installed from SheetJS's own distribution site at build time; nothing is fetched at runtime. |
| **PDF (`.pdf`)** | `jspdf` 4.2.1 | Pages drawn as vector graphics in memory. | Since v1.9.0.2 the library's unused option to load a viewer from a public website is removed at build time; the package contains no address of an outside server. |
| **PowerPoint (`.pptx`)** | `pptxgenjs` 4.0.1 | Slides built with native shapes, tables and text. | No images are embedded in exports. |

- **Who may export:** a Site Owner setting limits project and Executive story exports to everyone who can read, to Members, or to owners only; the full Excel export and the portfolio pack have stricter limits.
- Exported files carry the exporting user's display name and the time on the closing page, so their origin is clear.
- Formatting in long texts (bullets, bold, italic; v1.9.2) is drawn by the same in-browser engines.

---

## 6. Security Testing & Engineering Practices

| Practice | State (v1.9.2) |
|---|---|
| **Dependency scan** (`npm audit`, shipped components) | 0 critical, 0 high. Remaining moderate findings are in Microsoft's SharePoint Framework packages, which only Microsoft can update. |
| **Browser penetration tests** (owner account) | v1.8.2: no exploitable path. v1.9.1: 7 checks passed — no calls outside the site, script input always shown as text (also in Present, Search and the export preview), `javascript:` links refused, no tokens in browser storage, no third-party scripts, script in the page address ignored, links to ppmcompass.com only on click. |
| **Input safety** | Links accept only web addresses (or a SharePoint `/sites/` path); project images only .png, .jpg, .jpeg, .gif and .webp (no SVG, no sharing links); React escapes all output; the only raw HTML (the export preview's SVG) escapes all text and accepts hex colours only. |
| **Automated tests** | 937 unit tests, run with the production build and packaging by GitHub Actions on every push. |
| **Security workflow** | Gitleaks (secrets, full history), Semgrep (static analysis) and a CycloneDX SBOM in GitHub Actions; Dependabot alerts. |
| **Accessibility** | Built toward WCAG 2.2 AA; live check of 22 screens in v1.9.1, its findings fixed in v1.9.2. |
| **Not yet done** | An independent external penetration test (possible on customer request); a formal screen-reader audit. |

---

## 7. Architecture & Security Sign-Off Summary

| Evaluation Criteria | Finding | IT Compliance Rating |
|---|---|---|
| **Data Hosting & Residency** | All data in the customer's SharePoint site. No vendor database. | **COMPLIANT** (Data Sovereignty) |
| **External Network Connections** | The app calls only its own SharePoint site. Outside links open only on a user's click. | **COMPLIANT** (No Data Sent Out) |
| **Identity & Authentication** | Microsoft 365 single sign-on. No service accounts or app secrets. | **COMPLIANT** (Zero-Trust Aligned) |
| **Tenant API Permissions** | No Web API permission requests. No Microsoft Graph access. | **COMPLIANT** (Least Privilege) |
| **Access Governance** | SharePoint groups on a dedicated communication site; Members edit without delete; only Owners delete. App rules are convenience, not the boundary. | **COMPLIANT** (Standard SharePoint Controls) |
| **Search & AI Governance** | Optional `Hidden` + `NoCrawl` on the PPM lists. | **COMPLIANT** (Discoverability Control) |
| **Concurrency & Integrity** | ETag / `If-Match` on saves; one report per project and month enforced by SharePoint. | **COMPLIANT** (Data Integrity) |
| **Licensing Mechanism** | Offline ECDSA P-256 signature check in the browser. | **COMPLIANT** (No Licence Server) |
| **Exit Strategy / Lockout** | Read-only when a licence ends; data stays readable and exportable; lists remain usable without the app. | **COMPLIANT** (No Vendor Lock-in) |
