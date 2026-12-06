# PPM Compass — SecOps Network and Package Audit Playbook

**Document code:** `SECOPS-AUDIT-PPMC-v1.9.2`
**Package:** `ppm-compass-360-v1.9.2.0.sppkg` (source project `ppm-portfolio-management`; internal name Portfolio365)
**Version:** 1.9.2 (package 1.9.2.0, released 6 December 2026)
**Audience:** information security analysts, SOC engineers, penetration testers, IT compliance auditors
**Purpose:** a repeatable procedure your own team can run to check the package and the running app: what it asks for, where it loads code from, what it contacts, and how licensing and exports work.

---

## Summary

The checks below need only standard tools (`unzip`, `grep`) and the browser's developer tools. Allow about 30 minutes. The "Expected result" column is what we measured on the released 1.9.2.0 package; compare it with what you find.

| Claim | How to check | Expected result |
|---|---|---|
| No API permissions | `AppManifest.xml` | No `<WebApiPermissionRequests>` element |
| Code hosted in your tenant | Web part manifest | `internalModuleBaseUrls: ["HTTPS://SPCLIENTSIDEASSETLIBRARY/"]` |
| No outside endpoints called by the app | URL scan of the bundles, then a network trace | Only XML namespaces, library help/error texts and two ppmcompass.com links opened on click (see 3.1) |
| No telemetry or analytics | Scan for tracker patterns | 0 matches |
| No `eval` | Scan for `eval(` | 0 matches |
| `new Function` | Scan | 2 matches, both library polyfills (see 3.3) |
| Offline licence check | Network trace while entering a key | No request leaves the tenant |
| Exports built in the browser | Network trace during Excel, PDF and PowerPoint export | No request leaves the tenant |

What this playbook does **not** claim: that the page makes no requests outside `*.sharepoint.com`. SharePoint itself loads Microsoft resources (for example from `*.cdn.office.net`, `res-1.cdn.office.net` or `login.microsoftonline.com`) on every modern page, with or without PPM Compass. The test in Step 4 separates those from the app.

---

## Step 1: Unpack the package

An `.sppkg` file is a ZIP archive (Open Packaging Conventions).

```bash
mkdir -p ~/ppmc-audit && cd ~/ppmc-audit
cp /path/to/ppm-compass-360-v1.9.2.0.sppkg ./ppmc.zip
unzip -q ppmc.zip -d pkg && cd pkg
find . -type f | sort
```

### 1.1 Baseline for 1.9.2.0

- Package size: **933,678 bytes**; **41 ZIP entries** (36 files plus folder entries).
- `AppManifest.xml`, `[Content_Types].xml`, `_rels/…`, `feature_87811cbc-af00-491d-8638-b3d01c172f87.xml` (+ `.config.xml`), `ClientSideAssets.xml` (+ `.config.xml`), `assets/ppm-compass-icon.png`.
- The web part definition: `87811cbc-af00-491d-8638-b3d01c172f87/WebPart_b56b1a65-18f3-4041-866b-82bfcc050e4a.xml`.
- `ClientSideAssets/`: **18 JavaScript files** with content hashes in their names (main bundle `ppm-portfolio-web-part_<hash>.js`, numbered library chunks `chunk.478`, `594`, `720`, `908`, `959`, and named app chunks such as `chunk.ppm-analytics`, `chunk.ppm-export`, `chunk.ppm-import`, `chunk.ppm-owner-tools`), **3 `.LICENSE.txt`** files and the app icon.

The hashes change with every build; the structure does not. A different file count or a file without a hash is worth a question to us.

---

## Step 2: Manifests and permissions

### 2.1 `AppManifest.xml`

```bash
grep -i "WebApiPermissionRequests" AppManifest.xml || echo "OK: no API permission requests"
```

Expected content (shortened; the `Properties` block holds the store title, links and descriptions):

```xml
<App xmlns="http://schemas.microsoft.com/sharepoint/2012/app/manifest"
     Name="PPM Compass"
     ProductID="c18191ca-ceb4-47f6-8999-599bdd8bfde1"
     SharePointMinVersion="16.0.0.0"
     IsClientSideSolution="true"
     Version="1.9.2.0"
     SkipFeatureDeployment="true"
     IsDomainIsolated="false">
  <Properties>…</Properties>
</App>
```

- No `<WebApiPermissionRequests>`: nothing for an admin to approve in the API access page, no Microsoft Graph or Entra ID scopes.
- `SkipFeatureDeployment="true"`: the admin can make the app available to all sites when uploading it to the tenant App Catalog. It still does nothing until a Site Owner adds the web part to a page and runs Setup.

### 2.2 Web part manifest

```bash
cat 87811cbc-*/WebPart_*.xml | tr ',' '\n' | grep -E 'alias|version"|supportedHosts|internalModuleBaseUrls|requiresCustomScript'
```

Expected:

- `alias`: `PpmPortfolioWebPart`, `version`: `1.9.2`
- `supportedHosts`: `SharePointWebPart`, `SharePointFullPage` (no Teams host)
- `internalModuleBaseUrls`: `["HTTPS://SPCLIENTSIDEASSETLIBRARY/"]`: all scripts are served from your App Catalog's client-side asset library, not from a vendor CDN.
- `requiresCustomScript` is not set (false): the web part works on sites where custom script is blocked.

---

## Step 3: Static scan of the bundles

```bash
cd ClientSideAssets
```

### 3.1 URLs in the code

```bash
grep -Eoh "https?://[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" *.js | sort | uniq -c | sort -rn
```

Expected for 1.9.2.0, in three groups:

| Group | Hosts | Why they are there |
|---|---|---|
| XML namespaces | `schemas.openxmlformats.org`, `schemas.microsoft.com`, `www.w3.org`, `purl.org`, `purl.oclc.org`, `openoffice.org`, `docs.oasis-open.org`, `sheetjs.openxmlformats.org`, `jspdf.default.namespaceuri` | Identifiers written into Excel, PowerPoint and PDF files. Never requested. |
| Library help and error texts | `github.com`, `gitbrent.github.io`, `pnp.github.io`, `stuk.github.io`, `sheetjs.com` | Links in error messages and comments of PptxGenJS, PnPjs, JSZip and SheetJS. Never requested. |
| Product links | `ppmcompass.com` (2) | Terms and licence text. Opened in a new tab only when a user clicks them. |

The three `.LICENSE.txt` files also contain URLs (library home pages and authors); they are text files and are never executed.

Also check:

```bash
grep -Eoh "wss?://" *.js | sort -u            # expected: nothing
```

### 3.2 Telemetry and analytics

```bash
grep -Eil "(google-analytics|googletagmanager|mixpanel|segment\.io|clarity\.ms|sentry\.io|applicationinsights|appinsights|datadoghq|hotjar)" *.js \
  || echo "OK: no trackers"
```

Expected: no matches.

### 3.3 Dynamic code

```bash
grep -Ec "\beval\s*\(" *.js | grep -v ":0$" || echo "OK: no eval"
grep -Eo "new Function\([^)]{0,30}" *.js
```

Expected:

- `eval(`: 0.
- `new Function`: 2 matches, both standard library polyfills that find the global object or set up `setImmediate` (`new Function("return this")` in the main bundle, `new Function(""+e)` in `chunk.478`). Neither runs user or remote input.

### 3.4 HTML sinks

```bash
grep -Ec "innerHTML\s*=" *.js | grep -v ":0$"
grep -Ec "dangerouslySetInnerHTML" *.js | grep -v ":0$"
```

Expected and explained:

- `innerHTML =` appears once, in `chunk.478`, inside jsPDF's optional `html()` plugin. PPM Compass draws PDFs with jsPDF's vector calls (`text`, `rect`, `line`, images) and never calls `html()`; the libraries that path needs (`html2canvas`, `dompurify`, `canvg`) are excluded from the build.
- `dangerouslySetInnerHTML` appears only in `chunk.ppm-export`, for the export preview. It inserts an SVG the app builds itself; all text in it is escaped first.
- All other screens are React components; text entered by users is rendered as text. User-entered links are limited to `http`, `https`, `mailto` and relative links.

---

## Step 4: Network trace in the browser

### 4.1 Set up

1. Open Edge or Chrome in an InPrivate / Incognito window and sign in to SharePoint.
2. Open a modern SharePoint page **without** PPM Compass, open DevTools (F12) → **Network**, tick **Preserve log**, reload. Note the hosts: this is SharePoint's own baseline.
3. Now open the page with PPM Compass and clear the log.
4. Filter out Microsoft 365 traffic, for example:
   `-domain:*.sharepoint.com -domain:*.office.net -domain:*.office.com -domain:*.microsoft.com -domain:*.microsoftonline.com -domain:*.msauth.net -domain:*.live.com`

### 4.2 Use the app

1. Browse **Portfolio**, **My Projects**, **All Milestones**, **All Risks & Issues**, **Analytics**, **Heatmap**, and **My Portfolio** and **Strategy** if switched on.
2. Open a project, change a milestone, save. Use **Flip through** to move between projects.
3. Export: **Reports → Export Portfolio…** (Excel), a project's PDF, and a PowerPoint export.
4. As a Site Owner, open **Site Owner Tools** and look at **Health & Setup**, **Settings**, **Security**, **People & access** and **License**.

### 4.3 What you should see

- With the filter: **no requests**.
- Without the filter: data calls go to `https://<tenant>.sharepoint.com/sites/<site>/_api/…` (lists, current user, site groups and similar) and script files come from your tenant's client-side asset library (served by SharePoint, sometimes through the Microsoft 365 public CDN if your tenant has it switched on). Any other hosts should match the baseline from 4.1.
- Clicking **Release notes**, **Terms** or the licence text opens ppmcompass.com in a new tab: a normal navigation by the user, not a background request.
- **Request licence** (shown to Site Owners during the trial) opens the user's own mail program with a pre-filled e-mail. Nothing is sent by the app.

### 4.4 Offline licence check

1. Keep the Network tab recording. Open **Site Owner Tools → License** (🔑).
2. Paste a licence key and confirm.
3. Expected: no request outside the tenant. The key is a signed token; the app checks the signature in the browser with `crypto.subtle.verify` (ECDSA P-256, public key compiled into the bundle). Saving the key writes it to the configuration list `PPM_CFG_AppSettings` on the site.
4. When a key or trial ends, the app becomes read-only (`writeBlocked`): reading, dashboards and exports keep working; no data is changed or locked away.

### 4.5 Exports

Excel (SheetJS 0.20.3), PDF (jsPDF 4.2.1) and PowerPoint (PptxGenJS 4.0.1) files are built in browser memory and saved with a `blob:` URL. Expected: only the SharePoint reads needed for the data; no upload or conversion service. Since 1.9.0.2 the jsPDF loader that could fetch PDFObject from a public CDN is removed: the code path throws "disabled in this build" and no CDN host is in the bundle.

---

## Step 5: Third-party components

| Package | Version | Licence | Purpose |
|---|---|---|---|
| SharePoint Framework (`@microsoft/sp-*`) | 1.23.2 | Microsoft | Web part runtime, provided by SharePoint |
| React / React DOM | 17.0.1 | MIT | User interface |
| PnPjs (`@pnp/sp`) | 4.20.x | MIT | SharePoint REST calls |
| tslib | 2.3.1 | 0BSD | TypeScript helpers |
| SheetJS (`xlsx`) | 0.20.3 (from SheetJS's own release, not the outdated npm 0.18.5) | Apache 2.0 | Excel import and export |
| jsPDF | 4.2.1 | MIT | PDF export |
| PptxGenJS (with JSZip) | 4.0.1 | MIT | PowerPoint export |

Fluent UI is no longer a direct dependency (removed in 1.9.2). The full list with transitive components, the npm audit result and the SBOM are in the product's third-party component document; ask us for the current copy.

**Excluded optional libraries.** jsPDF can load `html2canvas`, `dompurify` and `canvg` for its HTML and SVG features. PPM Compass does not use those features; since 1.0.1.13 the build excludes the three libraries (`webpack.IgnorePlugin`), so they are not in the package. Since 1.9.0.2 the jsPDF CDN loader is removed as well (see 4.5).

---

## Step 6: Sign-off record

```
===============================================================================
                     PPM COMPASS — SECOPS AUDIT RECORD
===============================================================================
Package inspected:   ppm-compass-360-v1.9.2.0.sppkg   Size: ____________ bytes
SHA-256:             ______________________________________________________
Inspection date:     ____________________
Engineer:            ____________________

[ ] 1. AppManifest.xml: no WebApiPermissionRequests; ProductID c18191ca-…
[ ] 2. Web part manifest: internalModuleBaseUrls = SPCLIENTSIDEASSETLIBRARY;
       no custom script required
[ ] 3. URL scan: only the expected groups (namespaces, library texts,
       ppmcompass.com links); no wss://
[ ] 4. No telemetry or analytics libraries
[ ] 5. eval: 0; new Function: 2 library polyfills
[ ] 6. Network trace: no requests beyond the SharePoint/Microsoft 365 baseline
[ ] 7. Licence check: no outside request
[ ] 8. Exports: built in the browser; no outside request

Findings / deviations:
_______________________________________________________________________________
_______________________________________________________________________________

Result:   [ ] Approved   [ ] Approved with conditions   [ ] Not approved
Signature: ____________________
===============================================================================
```

Questions about a finding: support@ppmcompass.com.
