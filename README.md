# PPM Compass 360 for Microsoft 365

> **In-Tenant Project Portfolio Management (PPM) & Strategic Portfolio Management (SPM) for Microsoft SharePoint Online.**

## Overview

**PPM Compass 360** is a native SharePoint Framework (SPFx) application engineered to deliver practical project portfolio governance and strategic alignment without the heavy administrative overhead of traditional enterprise PPM suites or the recurring per-seat licensing fees of Microsoft Power Apps.

### Key Capabilities

- **100% In-Tenant Data Sovereignty:** Zero data egress. All project data, risks, milestones, and financial records reside strictly within your Microsoft 365 / SharePoint Online tenant boundary.
- **Strategic Portfolio Management (SPM):** Connect projects directly to strategic objectives, evaluate objective progress independently, run coverage gap analysis to identify unfunded goals, and roll up budgets without double counting.
- **Automated Governance & Health Radar:** Algorithmic RAG health status derived from schedule, cost, risk, and scope indicators.
- **Milestone Trend Analysis (MTA):** Visual timelines, baseline comparison tracking, and uncertainty interval bands.
- **Native Least-Privilege Architecture:** Seamlessly integrates with Microsoft 365 permissions on dedicated Communication Sites. Site Members edit with automatic "Contribute Without Delete" protection, Site Visitors read, and Site Owners administer.
- **Bilingual Out-of-the-Box:** Instant English and German top-bar toggle with regional date, month, and number formatting.
- **Predictable Flat Licensing:** Flat annual per-site collection licensing with unlimited users, zero per-seat taxes, and zero Power Apps viewer license requirements.

---

## Repository Structure & Clean URL Sitemap

This repository houses the complete public website and interactive demo for PPM Compass 360, built with clean, extensionless URLs:

| Path | Description |
| :--- | :--- |
| [`/`](https://ppmcompass.com/) | Homepage featuring executive overview, feature breakdown, and social proof. |
| [`/products/ppm-compass-360/`](https://ppmcompass.com/products/ppm-compass-360/) | Deep-dive technical specifications, governance architecture, and feature catalog. |
| [`/strategy/`](https://ppmcompass.com/strategy/) | Strategic Portfolio Management (SPM) module: corporate strategy to execution, coverage gap analysis, and objective tracking. |
| [`/who-is-this-for/`](https://ppmcompass.com/who-is-this-for/) | Positioning guide and detailed competitor comparison (Planview, Clarity, ServiceNow SPM, OnePlan, Smartsheet). |
| [`/demo/`](https://ppmcompass.com/demo/) | Interactive in-browser UI mockup of the app with sample data (not a SharePoint site). |
| [`/pricing/`](https://ppmcompass.com/pricing/) | Transparent site licensing tiers, 30-day evaluation request, and Power Apps ROI calculator. |
| [`/release-notes/`](https://ppmcompass.com/release-notes/) | Chronological product release notes, feature changelogs, and upgrade guidance. |
| [`/erp-importer/`](https://ppmcompass.com/erp-importer/) | Enterprise ERP and finance integration importer documentation. |
| [`/blog/the-automation-trap/`](https://ppmcompass.com/blog/the-automation-trap/) | In-depth article: Why lightweight PPM does not need real-time sync for SMEs. |
| [`/support/`](https://ppmcompass.com/support/) | Technical documentation, SPFx deployment guide (under 10 minutes), and security FAQ. |
| [`/partners/`](https://ppmcompass.com/partners/) | Solution provider and implementation partner program hub. |
| [`/privacy/`](https://ppmcompass.com/privacy/) & [`/terms/`](https://ppmcompass.com/terms/) | Enterprise terms of service and privacy compliance documentation. |
| `sitemap.xml` & `robots.txt` | Search engine crawling directives and XML sitemap configuration. |

---

## Live Website & GitHub Pages Deployment

This static site is pre-configured for **GitHub Pages** deployment with clean URLs:

1. In your GitHub repository, navigate to **Settings > Pages**.
2. Under **Build and deployment > Branch**, select `main` (or `master`) and directory `/(root)`.
3. Custom domain routing is handled via [`CNAME`](file:///Users/manu/Antigravity/Project1/CNAME) pointing to `ppmcompass.com`.
4. Enforce **HTTPS** in the repository settings.

---

## Contact & Links

- **Website:** [https://ppmcompass.com](https://ppmcompass.com)
- **Technical Support:** [support@ppmcompass.com](mailto:support@ppmcompass.com)
- **Partner Inquiries:** [partner@ppmcompass.com](mailto:partner@ppmcompass.com)
- **Commercial Inquiries:** [contact@ppmcompass.com](mailto:contact@ppmcompass.com)
