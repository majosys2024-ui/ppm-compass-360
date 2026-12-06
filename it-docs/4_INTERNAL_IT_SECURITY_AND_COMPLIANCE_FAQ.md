# PPM Compass — Internal IT Security and Compliance FAQ

**Document type:** questions for the IT security review and vendor risk assessment
**Product:** PPM Compass (internal name Portfolio365)
**Package:** `ppm-compass-360-v1.9.2.0.sppkg` (source project `ppm-portfolio-management`)
**Version:** 1.9.2 (package 1.9.2.0, released 6 December 2026)
**Audience:** CISOs, security auditors, enterprise architects, SharePoint administrators, compliance and privacy officers
**How to use it:** the questions follow the topics of common questionnaires (for example CSA CAIQ, ISO/IEC 27001 Annex A) and the Microsoft 365 shared-responsibility model. This document is a vendor self-assessment, not a certification. The checks in the *SecOps Network and Package Audit Playbook* let your team verify the technical answers.

---

## Domain 1: Architecture and data location

### Q1: Where is our data stored?
In your own Microsoft 365 tenant: in SharePoint lists on the site where PPM Compass is installed (for example `https://<company>.sharepoint.com/sites/ppm`), so in your tenant's Microsoft 365 data location. Nothing is stored on vendor systems.

### Q2: Are there vendor servers, databases or cloud services?
No. PPM Compass is a SharePoint Framework (SPFx) web part: one `.sppkg` file (about 0.9 MB) uploaded to your App Catalog. It runs in the user's browser as the signed-in user. There is no server, database, service account, app registration, Power App, flow or premium connector. Nothing runs when nobody has the page open.

### Q3: Can the vendor access our data or our SharePoint?
No. The vendor has no account, credentials, admin access or outbound channel. Support works with what you choose to send, for example the text from **Copy diagnostics** (see Q9).

### Q4: What happens if the vendor stops?
The app keeps running with its current licence and becomes read-only when the licence ends (see Q22). Your data stays in standard SharePoint lists, usable in SharePoint, Excel, Power BI or PowerShell with or without the app. Removing the app leaves all lists and data in place. Full source, a build guide and architecture documents exist; an escrow or source-access arrangement can be agreed.

### Q5: Is our data mixed with other customers' data?
No. Each installation lives entirely in its own site in its own tenant. There is no shared database.

---

## Domain 2: Network and data leaving the tenant

### Q6: What outside connections does the app make?
The app's own code calls only the SharePoint site it runs on (`/_api/…`). It has no telemetry, analytics, licence server, AI service, web fonts or maps. Two things to know:
- The modern SharePoint page itself loads Microsoft 365 resources (for example from `*.cdn.office.net`) whether or not PPM Compass is on it.
- Some links open outside pages **only when a user clicks them**: release notes, terms and licence text on ppmcompass.com, and **Request licence** for Site Owners during the trial, which opens the user's own mail program with a pre-filled e-mail. Nothing is sent by the app.

### Q7: Do we need firewall or proxy changes?
No. Everything runs over the HTTPS connections to SharePoint Online that Microsoft 365 already needs.

### Q8: Are scripts loaded from public CDNs?
No vendor or public CDN. The web part manifest sets `internalModuleBaseUrls` to `HTTPS://SPCLIENTSIDEASSETLIBRARY/`: all scripts are served from your App Catalog's asset library (or through your tenant's Microsoft 365 public CDN, if you have switched it on). Since 1.9.0.2 the jsPDF code path that could load a viewer script from a public CDN is removed from the build.

### Q9: Is there telemetry, error reporting or usage tracking?
No trackers, beacons, crash reporters or tracking cookies. Error details stay in the browser. **Copy diagnostics** (Site Owner Tools) puts a technical summary (versions, settings, list health, per-screen timings) on the clipboard; it leaves the browser only if the user pastes it somewhere, for example into a support e-mail.

### Q10: WebSockets, WebRTC or background polling?
None. The app makes ordinary REST calls when a user opens a screen or saves something. Nothing runs on a schedule.

---

## Domain 3: Sign-in, permissions and access

### Q11: How are users signed in? Does the app handle passwords or tokens?
Sign-in is Microsoft Entra ID through SharePoint, so your MFA and Conditional Access policies apply. The app never sees passwords and stores no tokens; it uses the SharePoint session the user already has.

### Q12: Does it need an app registration or Graph / Entra ID permissions?
No. `AppManifest.xml` has no `<WebApiPermissionRequests>`, so there is nothing to approve on the API access page. The web part does not need custom script on the site.

### Q13: Who can do what?
SharePoint's standard groups decide, on a **dedicated communication site** (Setup refuses to start on a Microsoft 365 group team site):
- **Owners:** Full Control. Run Setup, Security & Permissions, Settings and licence entry. Only Owners can delete items.
- **Members:** "Contribute Without Delete" on the PPM lists, applied by a Site Owner with **Security & Permissions → Apply**. Optionally (since 1.4.1) Members get only Read on the site itself, so they can edit PPM data but not pages or other libraries.
- **Visitors:** Read. The Finance list can be hidden from Visitors.
- Two optional settings, both **off by default** (1.9.1): portfolio owners may import Finance figures (only for people the Site Owner has given edit rights on the Finance list; Apply never grants them), and *Own allocation* lets Apply give Visitors "Contribute Without Delete" on the allocation and capacity lists so team members can maintain their own allocation.

The older "Zero Member Access" model (everyone a Visitor with broken inheritance) was replaced in 1.1.0.

### Q14: Can a user get around the rules with browser tools or REST?
Around **SharePoint permissions**: no. SharePoint checks every request and refuses what the user's group doesn't allow (for example a Visitor writing, or a Member deleting).
Around the **app's own rules**: yes, and we say so plainly. Rules such as "only the project's PL, deputy and sponsor may edit it", locked status reports or portfolio ownership are enforced by the app, not by SharePoint. A Member who edits through the list UI or REST can change any item on the PPM lists. Version history and the Purview audit log show who changed what. If that is not acceptable for some data, keep those people in Visitors.

### Q15: How does "View as" work?
Site Owners can preview the app as a Visitor sees it. It is a preview inside the browser only; it changes no permissions, and the real rights of the Owner still apply to anything the Owner does.

---

## Domain 4: Data protection, search and Copilot

### Q16: Is data encrypted?
In transit: HTTPS (TLS) between browser and SharePoint Online, managed by Microsoft. At rest: Microsoft 365's standard encryption for SharePoint, including Customer Key if your tenant uses it. PPM Compass adds no storage of its own.

### Q17: Can we keep PPM data out of enterprise search and Microsoft 365 Copilot?
Yes, optionally. In **Security & Permissions** a Site Owner can hide each PPM list: the app sets SharePoint's `Hidden = true` and `NoCrawl = true` on the list. The rows are then excluded from the search index, which Copilot draws on, and the lists disappear from Site Contents. The app only turns these flags on, never off. It is not switched on automatically; decide per installation.

### Q18: What happens when two people edit the same item?
Since 1.9, saves use SharePoint's ETag (`If-Match`). If someone else saved the item after the form was opened, SharePoint refuses the write and the user sees a "changed since you opened it" message with **Reload**. Nothing is silently overwritten. One status report per project and month is enforced by a unique key in SharePoint (`StatusKey`).

### Q19: Does version history fill up our storage?
Setup sets a version limit of **100** on the PPM lists and **300** on the Projects list, enough for a long audit trail without unlimited growth. Your tenant's retention policies still apply on top.

### Q20: What about the 5,000-item list view threshold?
- Setup indexes every column the app filters or sorts by.
- Queries use index-friendly positive filters (`eq` / `or`).
- Large lists are paged by `Id` cursor, and history screens read indexed month windows.
- SharePoint throttling is retried automatically.

Measured so far on a test site with 17 projects; a load test with large data is prepared but not yet run (Copy diagnostics records per-screen timings for it).

---

## Domain 5: Licence, recovery and operations

### Q21: How is the licence checked without a licence server?
A licence key is a token signed by the vendor (ECDSA P-256), bound to a site or tenant. The browser checks the signature with the Web Crypto API (`crypto.subtle.verify`) and a public key built into the package. No network call is made. The key is stored in the site's `PPM_CFG_AppSettings` list. A browser-side check can't be made fully tamper-proof; it is obfuscated and checked twice, and the licence agreement covers the rest.

### Q22: What happens when the trial or licence ends? Can we lose access to our data?
No. The app becomes **read-only**: no creating or editing, but every screen, dashboard and export (Excel, PDF, PowerPoint) keeps working. No data is changed, hidden or locked away, and the lists stay fully usable in SharePoint.

### Q23: How are exports made?
In the browser, with SheetJS (Excel, 0.20.3), jsPDF (PDF, 4.2.1) and PptxGenJS (PowerPoint, 4.0.1). The file is built in memory and saved to the user's device; no conversion service is used. A Site Owner setting limits who may export (everyone who can open the data, Members and owners, or owners only).

### Q24: Backup and restore?
Standard Microsoft 365:
- **Version history** on every PPM list (100 versions; 300 on Projects) to see or restore earlier values.
- **Recycle bin:** deleted items and lists can be restored for 93 days (first- and second-stage).
- **Microsoft Purview** audit log and retention policies, if your tenant uses them.
- Optional **Microsoft 365 Backup** or a third-party backup, or scheduled exports.
- **Health & Setup** in Site Owner Tools finds missing lists or columns and adds them without touching existing data.

### Q25: How do we update or roll back?
- **Update:** upload the new `.sppkg` over the old one in the App Catalog. Users get it on their next page load. Setup is needed only when a release says so (it then asks a Site Owner once); 1.9.2 needs no Setup. No stepping-stone versions have been needed so far; each release states it.
- **Roll back:** upload the previous package. Lists and data are not touched. Keep the last two packages.

### Q26: Anything to know about the newer features from an IT view?
- **Risk matrix (3×3):** drawn in the browser from the existing likelihood and impact fields; no extra lists or permissions.
- **My Portfolio:** uses the existing portfolio owners in `PPM_CFG_Portfolios`; no new roles.
- **Share link and Flip through:** a share link is a normal page link (`?project=<Nr>&tab=<tab>`) copied to the clipboard; Flip through moves between projects already loaded. No shortener or outside service.
- **Finance import (1.9.1, optional, off by default):** portfolio owners and the PPM team paste the figures Finance returned; the app then writes the Finance list, but only for people the Site Owner has given edit rights on it. This is the one case where the app writes that list.
- **1.9.2 security change:** only the PPM team, Site Owners and people who may edit the project (and a portfolio owner allowed to reopen) can unlock a status report, and project editors only until its due date. Before, anyone could unlock a report before its due date. As with all app rules, this is not a SharePoint permission (see Q14).

---

## Contact

Publisher: MonVogo Ventures Inc. (Ottawa, Canada). Security questions and support: support@ppmcompass.com.
