# Consultant CISO Security Briefing & IT Architecture Cover Page
**Document ID:** `PK-DOC-04`  
**Purpose:** Pre-Packaged Information Security Briefing for Client CISOs, SecOps & Enterprise Architecture Teams  
**Target Audience:** Chief Information Security Officers (CISO), IT Directors, Security Review Boards  
**Submitted By:** `[Consultancy Name]` as Certified Implementation Partner  
**Target Solution:** PPM Compass 360 (Microsoft 365 In-Tenant SPFx Web Part)  

---

## 1. Executive Summary for Information Security Leadership

This briefing is prepared for the IT Security and Enterprise Architecture leadership of `[Client Organization Name]` regarding the proposed deployment of **PPM Compass 360** for the corporate Project Management Office (PMO).

### The Critical Security Distinction: Native In-Tenant vs. SaaS
Most Project Portfolio Management (PPM) solutions operate as third-party Software-as-a-Service (SaaS) clouds, requiring corporate project charters, proprietary product roadmaps, resource capacities, and capital expenditure figures to be ingested into external vendor databases.

**PPM Compass 360 takes the opposite architectural approach:**
* **100% In-Tenant Execution:** The solution is packaged as a standard Microsoft SharePoint Framework (SPFx) web part (`ppm-compass-360.sppkg`).
* **No Data Sent Out by the App:** All project data, milestone schedules, risks, and financial figures are stored in your existing Microsoft 365 SharePoint Online tenant. Data leaves it only when a user saves an Excel, PowerPoint or PDF export.
* **No Vendor Cloud Infrastructure:** There are **zero external databases, zero background alerting servers, zero tracking pixels, and zero third-party telemetry endpoints**.
* **Existing Identity & Compliance Boundaries:** All user authentication, data residency, retention, and encryption are governed 100% by your existing Microsoft 365 security perimeter, Azure Active Directory (Entra ID), and conditional access policies.

---

## 2. Core Security & Architectural Attestation

| Security Domain | PPM Compass 360 In-Tenant Standard | Conventional SaaS PPM Competitors |
| :--- | :--- | :--- |
| **Data Storage Location** | Native SharePoint Online lists in Client tenant (`PPM_APP_*`). | External vendor multi-tenant cloud database (AWS, GCP, Azure). |
| **Data Egress Over Network** | **ZERO.** No outbound network calls to external APIs or servers. | Continuous bi-directional egress of corporate roadmap & budget data. |
| **Authentication & IAM** | Native Microsoft 365 OAuth 2.0 / Entra ID with existing MFA. | SAML/SSO integration required; separate vendor user directory. |
| **Third-Party Sub-Processors** | **ZERO sub-processors.** Client is sole Data Controller & Processor. | 5 to 15 third-party sub-processors requiring DPA legal reviews. |
| **Encryption at Rest & Transit**| Customer-managed M365 keys (BitLocker / TLS 1.3). | Vendor-managed encryption keys. |
| **Audit Log Integration** | Native Microsoft 365 Unified Audit Log (UAL) tracking. | Proprietary vendor logs requiring SIEM integration connectors. |
| **Code Execution Model** | Sandboxed client-side React bundle in user browser. | Proprietary backend server code executing outside client boundary. |

---

## 3. Permission Model

SharePoint permissions decide what each person can do. The app never has more rights than the signed-in user. It runs on a dedicated communication site with the standard groups:

* **Site Owners:** Full Control. They run Setup, change settings and permissions, and are the only ones who can delete data.
* **Site Members:** add and edit project data, without delete.
* **Site Visitors:** read. The finance list can be hidden from them. They can write only to a few lists, for example lessons.

A Site Owner applies these rights in the app under **Security**. The recommended settings also hide the lists from Site Contents and exclude them from search.

**Tell the client's IT team plainly:** rules inside the app, such as "only the project leader edits this project", are not a security boundary. Someone with edit rights on a list can change its items directly in SharePoint; version history records it.

---

## 4. Security Documentation

The current information for IT (version 1.10) is one page: <https://ppmcompass.com/it-docs/>. It covers data flow, permissions, storage, Copilot, components, installation and updates. More detail is available on request from support@ppmcompass.com.

---

## 5. Quick Check for SecOps

1. Install the evaluation package on a SharePoint test site.
2. Open the browser's developer tools (`F12`) and select the **Network** tab. Switch on **Preserve log**.
3. Use the app: open projects, change a rating, filter the risk matrix.
4. The app's data requests go to your own SharePoint site (`/_api/...`). SharePoint itself also loads Microsoft's page resources, for example from `*.cdn.office.net`. No request goes to the vendor.

---

## 6. Consultant Information Security Sign-Off

* **Consulting Firm:** `[Consultancy Name]`
* **Lead Technical Advisor:** _________________________________________________
* **Client Security Officer:** ________________________________________________
* **Security Clearance Status:** [ ] Approved for Deployment [ ] Conditional Approval

**Client CISO / SecOps Approval Signature:** ____________________ **Date:** _________
