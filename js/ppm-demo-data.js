/* PPM Compass 360 -- website demo data (mock). Edit freely; the demo reads window.PPM_DEMO_DATA. */
window.PPM_DEMO_DATA = {
 "today": "2026-11-18",
 "appName": "PPM Compass 360",
 "tenant": "Contoso Global",
 "sitePath": "PMO Hub › Project Portfolio Management",
 "currentUser": {
  "name": "Sarah Jenkins",
  "initials": "SJ",
  "role": "PMO Lead & Portfolio Manager"
 },
 "portfolioManagers": {
  "IT & Infrastructure": "Sarah Jenkins",
  "Customer & Digital": "Sarah Jenkins",
  "Finance & Corporate": "Sarah Jenkins",
  "Operations & Supply Chain": "Marcus Brody",
  "Product Engineering": "Dr. Aris Thorne"
 },
 "personas": [
  {
   "name": "Sarah Jenkins",
   "initials": "SJ",
   "role": "PMO Lead & Portfolio Manager",
   "label": "Portfolio Mgr (3 PFs) & Lead"
  },
  {
   "name": "Marcus Brody",
   "initials": "MB",
   "role": "VP Operations & Portfolio Manager",
   "label": "Portfolio Mgr (Operations)"
  },
  {
   "name": "Dr. Aris Thorne",
   "initials": "AT",
   "role": "VP R&D & Portfolio Manager",
   "label": "Portfolio Mgr (Product Eng)"
  },
  {
   "name": "Devon Clark",
   "initials": "DC",
   "role": "Senior Project Manager",
   "label": "Project Lead / Deputy"
  },
  {
   "name": "Rachel Wu",
   "initials": "RW",
   "role": "Cybersecurity Lead",
   "label": "Project Lead (IT)"
  }
 ],
 "portfolios": [
  "IT & Infrastructure",
  "Operations & Supply Chain",
  "Product Engineering",
  "Customer & Digital",
  "Finance & Corporate"
 ],
 "months": [
  "Dec 2026",
  "Jan 2027",
  "Feb 2027",
  "Mar 2027",
  "Apr 2027",
  "May 2027"
 ],
 "projects": [
  {
   "id": 1,
   "number": "PPM-101",
   "name": "PPM Compass 360 - IT Portfolio Rollout",
   "type": "ORG",
   "portfolio": "IT & Infrastructure",
   "status": "Running",
   "phase": "Execution",
   "phases": [
    "Idea",
    "Planning",
    "Execution",
    "Closing"
   ],
   "priority": "Critical",
   "lead": "Sarah Jenkins",
   "sponsor": "David Vance",
   "sponsorTitle": "VP Technology & Risk",
   "deputy": "Devon Clark",
   "start": "2026-05-02",
   "end": "2027-02-18",
   "erp": "ORG.2026.100",
   "rag": {
    "overall": "Green",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Green",
    "scope": "Green"
   },
   "ragReason": null,
   "goal": "Replace spreadsheet trackers with one live portfolio view in Microsoft 365, so steering meetings run on the app instead of slides.",
   "scope": "One portfolio app for all IT projects, live in Microsoft 365.\n- **In scope:** process design, configuration, data migration, testing, training and hypercare\n- **Out of scope:** changes to upstream legacy systems\n- *Phase 2:* Operations and Finance portfolios",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "SharePoint lists provisioned and security reviewed with no open gaps; 11 of 14 IT projects migrated from spreadsheets; first two monthly status cycles completed on time.",
   "nextSteps": "Migrate the last three IT projects, train Project Leaders in the Operations portfolio, and prepare the go/no-go pack for company-wide rollout.",
   "outputPct": 75,
   "engagement": 5,
   "riskExposure": 12600,
   "financials": {
    "opexBudget": 148800,
    "opexActual": 106020,
    "opexPlanYear": 81600,
    "opexActualYtd": 76950,
    "capexBudget": 91200,
    "capexActual": 64980,
    "capexPlanYear": 48000,
    "capexActualYtd": 46170
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "PPM-101-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-05-21",
     "forecast": "2026-05-21",
     "actual": "2026-05-21",
     "status": "Completed",
     "show": true
    },
    {
     "id": "PPM-101-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-06-22",
     "forecast": "2026-06-22",
     "actual": "2026-06-22",
     "status": "Completed",
     "show": true
    },
    {
     "id": "PPM-101-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-07-25",
     "forecast": "2026-07-25",
     "actual": "2026-07-25",
     "status": "Completed",
     "show": false
    },
    {
     "id": "PPM-101-M04",
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-08-26",
     "forecast": "2026-08-26",
     "actual": "2026-08-26",
     "status": "Completed",
     "show": true
    },
    {
     "id": "PPM-101-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-09-28",
     "forecast": "2026-09-28",
     "actual": "2026-09-28",
     "status": "Completed",
     "show": true
    },
    {
     "id": "PPM-101-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-10-30",
     "forecast": "2026-10-30",
     "actual": "2026-10-30",
     "status": "Completed",
     "show": false
    },
    {
     "id": "PPM-101-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2026-12-01",
     "forecast": "2026-12-01",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "PPM-101-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-01-02",
     "forecast": "2027-01-02",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "PPM-101-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-02-05",
     "forecast": "2027-02-05",
     "actual": null,
     "status": "On Track",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-001",
     "type": "Risk",
     "title": "Pilot site training slips",
     "description": "Key users at the pilot site are booked on the year-end close; training may slip into January.",
     "category": "Schedule",
     "likelihood": "High",
     "impact": "Medium",
     "rating": "High",
     "status": "Mitigating",
     "owner": "Sarah Jenkins",
     "raised": "2026-05-17",
     "mitigation": "Two short sessions in December plus recorded videos; sponsor agreed the fallback date.",
     "exposure": 9000,
     "target": "2026-11-06"
    },
    {
     "id": "R-002",
     "type": "Risk",
     "title": "Single admin for SharePoint setup",
     "description": "Only one SharePoint administrator can run Setup and apply permissions; availability is limited in Q4.",
     "category": "Resource",
     "likelihood": "High",
     "impact": "Low",
     "rating": "Medium",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-06-09",
     "mitigation": "Second admin shadows the next Setup run; runbook written.",
     "exposure": 9000,
     "target": "2026-12-03"
    },
    {
     "id": "R-003",
     "type": "Risk",
     "title": "Project data needs clean-up before import",
     "description": "Legacy project lists contain duplicates and missing owners; import may need extra clean-up cycles.",
     "category": "Quality",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Resolved",
     "owner": "Felix Braun",
     "raised": "2026-07-02",
     "mitigation": "Data owners review the import file per portfolio before go-live.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-06-11",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "David Vance"
    }
   ],
   "decisions": [
    {
     "number": "D-001",
     "date": "2026-05-22",
     "title": "Pilot with one portfolio before company-wide rollout",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Limits support load and gives real usage data before scaling.",
     "linked": "",
     "status": "Recorded"
    },
    {
     "number": "D-002",
     "date": "2026-06-26",
     "title": "Keep all project data inside our Microsoft 365 tenant",
     "decidedBy": "Head of PMO",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "No new vendor database to secure or audit; uses existing SharePoint permissions.",
     "linked": "CR-01",
     "status": "Recorded"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-11",
     "submitted": null,
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 75,
     "engagement": 5
    },
    {
     "month": "2026-10",
     "eac": 238000,
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 65,
     "engagement": 5
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 60,
     "engagement": 4
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 5
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 5
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 5
    },
    {
     "month": "2026-05",
     "submitted": "2026-06-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 5
    }
   ],
   "team": [
    {
     "person": "Sarah Jenkins",
     "role": "Project Leader",
     "fte": [
      55,
      40,
      50,
      40,
      55,
      50
     ]
    },
    {
     "person": "Devon Clark",
     "role": "Deputy",
     "fte": [
      25,
      20,
      25,
      10,
      20,
      20
     ]
    },
    {
     "person": "Felix Braun",
     "role": "Architect",
     "fte": [
      40,
      45,
      40,
      40,
      30,
      30
     ]
    },
    {
     "person": "Giorgio Pellegrini",
     "role": "Solution Architect",
     "fte": [
      20,
      20,
      25,
      20,
      20,
      20
     ]
    },
    {
     "person": "James Okafor",
     "role": "QA Lead",
     "fte": [
      20,
      20,
      10,
      10,
      20,
      25
     ]
    }
   ]
  },
  {
   "id": 2,
   "number": "ERP-201",
   "name": "Cloud ERP Migration & Warehouse Inventory Sync",
   "type": "PRO",
   "portfolio": "Operations & Supply Chain",
   "status": "Running",
   "phase": "Execution",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "Critical",
   "lead": "Devon Clark",
   "sponsor": "Michael Chang",
   "sponsorTitle": "COO",
   "deputy": "Sarah Jenkins",
   "start": "2026-01-03",
   "end": "2027-05-31",
   "erp": "PRO.2026.107",
   "rag": {
    "overall": "Yellow",
    "timeline": "Yellow",
    "budget": "Red",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Timeline flagged Yellow: supplier deliveries are two weeks late; recovery plan agreed with the sponsor.",
   "goal": "Move the on-premise ERP to the cloud and synchronise warehouse inventory in real time across three distribution centres.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Finance and procurement modules configured; data migration dry-run 2 finished with 99.2% record match; warehouse interface build 80% complete.",
   "nextSteps": "Close the integration test backlog, re-baseline the warehouse cut-over plan with the vendor, and confirm the extra test environment.",
   "outputPct": 50,
   "engagement": 3,
   "riskExposure": 576000,
   "financials": {
    "opexBudget": 1488000,
    "opexActual": 930000,
    "opexPlanYear": 816000,
    "opexActualYtd": 675000,
    "capexBudget": 912000,
    "capexActual": 570000,
    "capexPlanYear": 480000,
    "capexActualYtd": 405000
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "ERP-201-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-02-07",
     "forecast": "2026-02-07",
     "actual": "2026-02-07",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ERP-201-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-04-02",
     "forecast": "2026-04-02",
     "actual": "2026-04-02",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ERP-201-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-05-31",
     "forecast": "2026-05-31",
     "actual": "2026-05-31",
     "status": "Completed",
     "show": false
    },
    {
     "id": "ERP-201-M04",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-07-27",
     "forecast": "2026-07-27",
     "actual": "2026-07-27",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ERP-201-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-09-23",
     "forecast": "2026-09-23",
     "actual": "2026-09-23",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ERP-201-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-11-18",
     "forecast": "2026-11-18",
     "actual": "2026-11-18",
     "status": "Completed",
     "show": false
    },
    {
     "id": "ERP-201-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-01-14",
     "forecast": "2027-01-21",
     "actual": null,
     "status": "At Risk",
     "show": true
    },
    {
     "id": "ERP-201-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-03-10",
     "forecast": "2027-03-10",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "ERP-201-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-05-08",
     "forecast": "2027-05-22",
     "actual": null,
     "status": "Delayed",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-011",
     "sponsorAttention": true,
     "type": "Issue",
     "title": "Licence cost above contingency",
     "description": "The ERP vendor raised list prices by 9 %; the renewal exceeds the approved contingency.",
     "category": "Financial",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Mitigating",
     "owner": "Lucia Moreno",
     "raised": "2026-01-18",
     "mitigation": "Negotiation with the vendor; budget change request prepared for the steering committee.",
     "exposure": 144000,
     "target": "2027-01-03"
    },
    {
     "id": "R-012",
     "type": "Risk",
     "title": "Scanner lead time 14 weeks",
     "description": "Lead time for rugged warehouse scanners has increased to 14 weeks.",
     "category": "Supply Chain",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Devon Clark",
     "raised": "2026-02-11",
     "mitigation": "Order placed early; 20 loan devices reserved from the supplier.",
     "exposure": 1440000,
     "target": "2027-02-03"
    },
    {
     "id": "R-013",
     "type": "Risk",
     "title": "Works council consultation at site B",
     "description": "Consultation with the works council at site B may delay the rollout there.",
     "category": "External",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-03-03",
     "mitigation": "Early information session held; consultation scheduled for January.",
     "exposure": 1440000,
     "target": "2026-12-15"
    },
    {
     "id": "R-014",
     "type": "Risk",
     "title": "Stock sync performance unproven",
     "description": "Inventory sync between ERP and warehouse has not yet been tested at full data volume.",
     "category": "Technical",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Open",
     "owner": "Devon Clark",
     "raised": "2026-03-26",
     "mitigation": "Load test with production-size data planned in the next sprint.",
     "exposure": 360000,
     "target": "2026-11-18"
    },
    {
     "id": "R-015",
     "type": "Risk",
     "title": "Shared test environment",
     "description": "Another ERP project uses the same test environment during the cut-over rehearsal.",
     "category": "Schedule",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Resolved",
     "owner": "Devon Clark",
     "raised": "2026-04-18",
     "mitigation": "Test windows agreed with the other project; booking calendar in place.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-02-13",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Michael Chang"
    },
    {
     "number": "CR-02",
     "date": "2026-04-01",
     "title": "Add Power BI executive dashboard",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "Michael Chang"
    }
   ],
   "decisions": [
    {
     "number": "D-001",
     "date": "2026-01-23",
     "title": "Pilot with one portfolio before company-wide rollout",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Limits support load and gives real usage data before scaling.",
     "linked": "",
     "status": "Recorded"
    },
    {
     "number": "D-002",
     "date": "2026-02-28",
     "title": "Keep all project data inside our Microsoft 365 tenant",
     "decidedBy": "Head of PMO",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "No new vendor database to secure or audit; uses existing SharePoint permissions.",
     "linked": "CR-01",
     "status": "Recorded"
    },
    {
     "number": "D-003",
     "date": "2026-04-01",
     "title": "Status reports due by the 5th working day",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Gives Project Leaders month-end close while keeping reviews current.",
     "linked": "",
     "status": "Recorded"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 2760000,
     "submitted": "2026-11-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Red",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 3
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Green",
     "timeline": "Yellow",
     "budget": "Red",
     "resources": "Green",
     "scope": "Yellow",
     "outputPct": 45,
     "engagement": 3
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Red",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 2
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 2
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 3
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 3
    },
    {
     "month": "2026-05",
     "submitted": "2026-06-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 3
    },
    {
     "month": "2026-04",
     "submitted": "2026-05-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 15,
     "engagement": 2
    }
   ],
   "team": [
    {
     "person": "Devon Clark",
     "role": "Project Leader",
     "fte": [
      40,
      65,
      50,
      50,
      50,
      55
     ]
    },
    {
     "person": "Lucia Moreno",
     "role": "Deputy",
     "fte": [
      25,
      20,
      20,
      10,
      20,
      20
     ]
    },
    {
     "person": "Nina Schulz",
     "role": "Business Analyst",
     "fte": [
      0,
      55,
      50,
      10,
      10,
      10
     ]
    },
    {
     "person": "Anna Berg",
     "role": "Test Analyst",
     "fte": [
      10,
      10,
      10,
      10,
      10,
      10
     ]
    },
    {
     "person": "Kenji Sato",
     "role": "Developer",
     "fte": [
      15,
      10,
      10,
      0,
      15,
      15
     ]
    }
   ]
  },
  {
   "id": 3,
   "number": "CRM-202",
   "name": "B2B Customer Portal & Self-Service Order Tracking",
   "type": "PRO",
   "portfolio": "Customer & Digital",
   "status": "Running",
   "phase": "Execution",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "High",
   "lead": "Sarah Jenkins",
   "sponsor": "Jessica Miller",
   "sponsorTitle": "Commercial Director",
   "deputy": "Amara Diallo",
   "start": "2026-03-12",
   "end": "2027-01-27",
   "erp": "PRO.2026.114",
   "rag": {
    "overall": "Red",
    "timeline": "Red",
    "budget": "Yellow",
    "resources": "Red",
    "scope": "Yellow"
   },
   "ragReason": "Timeline and resources Red: integration testing blocked by missing test data; escalated to the sponsor for decision on scope split.",
   "goal": "Give B2B customers self-service order tracking and invoice download, cutting inbound service calls by 30%.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Portal design approved by the commercial team; order-tracking API connected to the ERP sandbox; 12 pilot customers onboarded to the test site.",
   "nextSteps": "Resolve the test-data blocker with IT, decide on the scope split proposed in CR-02, and restart UAT with the pilot customers.",
   "outputPct": 55,
   "engagement": 2,
   "riskExposure": 283600,
   "financials": {
    "opexBudget": 533200,
    "opexActual": 410440,
    "opexPlanYear": 292400,
    "opexActualYtd": 297900,
    "capexBudget": 326800,
    "capexActual": 251560,
    "capexPlanYear": 172000,
    "capexActualYtd": 178740
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "CRM-202-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-04-02",
     "forecast": "2026-04-02",
     "actual": "2026-04-02",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CRM-202-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-05-09",
     "forecast": "2026-05-09",
     "actual": "2026-05-09",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CRM-202-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-06-14",
     "forecast": "2026-06-14",
     "actual": "2026-06-14",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CRM-202-M04",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-07-19",
     "forecast": "2026-07-19",
     "actual": "2026-07-19",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CRM-202-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-08-24",
     "forecast": "2026-09-15",
     "actual": "2026-09-15",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CRM-202-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-09-29",
     "forecast": "2026-10-19",
     "actual": "2026-10-19",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CRM-202-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2026-11-02",
     "forecast": "2026-12-07",
     "actual": null,
     "status": "Delayed",
     "show": true
    },
    {
     "id": "CRM-202-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2026-12-08",
     "forecast": "2027-01-12",
     "actual": null,
     "status": "Delayed",
     "show": true
    },
    {
     "id": "CRM-202-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-01-12",
     "forecast": "2027-02-03",
     "actual": null,
     "status": "Delayed",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-021",
     "sponsorAttention": true,
     "type": "Issue",
     "title": "Portal response time above target",
     "description": "Order tracking pages load in 4-6 seconds for large customers; target is 2 seconds.",
     "category": "Technical",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Open",
     "owner": "Amara Diallo",
     "raised": "2026-03-27",
     "mitigation": "Query tuning and caching of order history in the current sprint.",
     "exposure": 71000,
     "target": "2027-02-28"
    },
    {
     "id": "R-022",
     "type": "Risk",
     "title": "ERP interface release may slip",
     "description": "The ERP team plans the order-status interface for January; a slip delays portal go-live.",
     "category": "Schedule",
     "likelihood": "Low",
     "impact": "High",
     "rating": "Medium",
     "status": "Open",
     "owner": "Priya Kumar",
     "raised": "2026-04-19",
     "mitigation": "Fallback: nightly order export for the first month.",
     "exposure": 710000,
     "target": "2026-12-08"
    },
    {
     "id": "R-023",
     "type": "Risk",
     "title": "Change lead leaves end of quarter",
     "description": "The change-management lead leaves at the end of the quarter.",
     "category": "Resource",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-05-14",
     "mitigation": "Successor named; handover plan with two-week overlap.",
     "exposure": 177000,
     "target": "2027-01-18"
    },
    {
     "id": "R-024",
     "type": "Risk",
     "title": "E-invoicing rules not final",
     "description": "National guidance on structured e-invoices is still being finalised.",
     "category": "Regulatory",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Mitigating",
     "owner": "Nina Schulz",
     "raised": "2026-06-06",
     "mitigation": "Invoice download kept in PDF and XML; format switch is configurable.",
     "exposure": null
    },
    {
     "id": "R-025",
     "type": "Risk",
     "title": "Identity provider contract renewal",
     "description": "The customer login provider contract renews mid-project with new terms.",
     "category": "Commercial",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Felix Braun",
     "raised": "2026-06-29",
     "mitigation": "Procurement reviewing terms; alternative provider assessed.",
     "exposure": null,
     "target": "2026-12-27"
    },
    {
     "id": "R-026",
     "type": "Risk",
     "title": "Few customer pilot users",
     "description": "Only three key accounts agreed to pilot the portal.",
     "category": "Commercial",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-07-22",
     "mitigation": "Sales to recruit two more accounts; incentive for early feedback.",
     "exposure": 177000,
     "target": "2026-10-25"
    },
    {
     "id": "R-027",
     "type": "Risk",
     "title": "Customer master data gaps",
     "description": "About 8 % of customer accounts lack a valid portal contact e-mail.",
     "category": "Quality",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Resolved",
     "owner": "Nina Schulz",
     "raised": "2026-08-14",
     "mitigation": "Account managers complete contacts before invitations are sent.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-04-21",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Jessica Miller"
    },
    {
     "number": "CR-02",
     "date": "2026-06-12",
     "title": "Add Power BI executive dashboard",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Portfolio owner",
     "requestedBy": "Jessica Miller"
    },
    {
     "number": "CR-03",
     "date": "2026-08-01",
     "title": "Shift go-live by two weeks for peak season",
     "category": "Schedule",
     "impact": "No cost impact, +2 weeks",
     "status": "Approved",
     "requestedBy": "Jessica Miller"
    }
   ],
   "decisions": [
    {
     "number": "D-001",
     "date": "2026-04-01",
     "title": "Pilot with one portfolio before company-wide rollout",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Limits support load and gives real usage data before scaling.",
     "linked": "",
     "status": "Recorded"
    },
    {
     "number": "D-002",
     "date": "2026-05-08",
     "title": "Keep all project data inside our Microsoft 365 tenant",
     "decidedBy": "Head of PMO",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "No new vendor database to secure or audit; uses existing SharePoint permissions.",
     "linked": "CR-01",
     "status": "Recorded"
    },
    {
     "number": "D-003",
     "date": "2026-06-12",
     "title": "Status reports due by the 5th working day",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Gives Project Leaders month-end close while keeping reviews current.",
     "linked": "",
     "status": "Recorded"
    },
    {
     "number": "D-004",
     "date": "2026-07-17",
     "title": "Add health radar to monthly portfolio reviews",
     "decidedBy": "Head of PMO",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "More signal than RAG alone without full earned-value admin.",
     "linked": "",
     "status": "Draft"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 894000,
     "submitted": "2026-11-05",
     "overall": "Red",
     "timeline": "Red",
     "budget": "Yellow",
     "resources": "Red",
     "scope": "Yellow",
     "outputPct": 55,
     "engagement": 2
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Red",
     "timeline": "Red",
     "budget": "Green",
     "resources": "Green",
     "scope": "Yellow",
     "outputPct": 50,
     "engagement": 1
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Red",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Yellow",
     "outputPct": 45,
     "engagement": 2
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Yellow",
     "timeline": "Red",
     "budget": "Yellow",
     "resources": "Red",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 3
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Yellow",
     "outputPct": 30,
     "engagement": 2
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Yellow",
     "outputPct": 25,
     "engagement": 2
    },
    {
     "month": "2026-05",
     "submitted": "2026-06-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Yellow",
     "outputPct": 20,
     "engagement": 1
    },
    {
     "month": "2026-04",
     "submitted": "2026-05-07",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Yellow",
     "outputPct": 15,
     "engagement": 3
    }
   ],
   "team": [
    {
     "person": "Amara Diallo",
     "role": "Project Leader",
     "fte": [
      40,
      40,
      40,
      40,
      40,
      40
     ]
    },
    {
     "person": "Priya Kumar",
     "role": "Deputy",
     "fte": [
      20,
      35,
      30,
      30,
      30,
      35
     ]
    },
    {
     "person": "Hannah Novak",
     "role": "Trainer",
     "fte": [
      10,
      15,
      10,
      0,
      15,
      10
     ]
    },
    {
     "person": "Olivia White",
     "role": "Change Manager",
     "fte": [
      15,
      10,
      10,
      10,
      15,
      15
     ]
    },
    {
     "person": "Yusuf Malik",
     "role": "Data Analyst",
     "fte": [
      30,
      20,
      35,
      30,
      35,
      30
     ]
    }
   ]
  },
  {
   "id": 4,
   "number": "CYB-203",
   "name": "M365 Zero-Trust Security & ISO 27001 Baseline",
   "type": "PRO",
   "portfolio": "IT & Infrastructure",
   "status": "Running",
   "phase": "Execution",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "Critical",
   "lead": "Rachel Wu",
   "sponsor": "David Vance",
   "sponsorTitle": "VP Technology & Risk",
   "deputy": "Sarah Jenkins",
   "start": "2026-04-02",
   "end": "2027-03-29",
   "erp": "PRO.2026.121",
   "rag": {
    "overall": "Green",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": null,
   "goal": "Reach ISO 27001 certification readiness with a zero-trust baseline across Microsoft 365.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Conditional access baseline rolled out to 2,400 users; privileged identity management live for all admin roles; ISO 27001 gap assessment closed.",
   "nextSteps": "Roll out device compliance policies to the remaining sites and run the internal audit rehearsal.",
   "outputPct": 65,
   "engagement": 4,
   "riskExposure": 46500,
   "financials": {
    "opexBudget": 322400,
    "opexActual": 209560,
    "opexPlanYear": 176800,
    "opexActualYtd": 152100,
    "capexBudget": 197600,
    "capexActual": 128440,
    "capexPlanYear": 104000,
    "capexActualYtd": 91260
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "CYB-203-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-04-26",
     "forecast": "2026-04-26",
     "actual": "2026-04-26",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CYB-203-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-06-07",
     "forecast": "2026-06-07",
     "actual": "2026-06-07",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CYB-203-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-07-17",
     "forecast": "2026-07-17",
     "actual": "2026-07-17",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CYB-203-M04",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-08-26",
     "forecast": "2026-08-26",
     "actual": "2026-08-26",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CYB-203-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-10-05",
     "forecast": "2026-10-05",
     "actual": "2026-10-05",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CYB-203-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-11-14",
     "forecast": "2026-11-14",
     "actual": "2026-11-14",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CYB-203-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2026-12-24",
     "forecast": "2026-12-24",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "CYB-203-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-02-03",
     "forecast": "2027-02-06",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "CYB-203-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-03-12",
     "forecast": "2027-03-12",
     "actual": null,
     "status": "On Track",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-031",
     "type": "Risk",
     "title": "ISO audit date fixed",
     "description": "The ISO 27001 certification audit date is fixed; open findings must close before it.",
     "category": "Regulatory",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Mitigating",
     "owner": "Felix Braun",
     "raised": "2026-04-17",
     "mitigation": "Weekly control review; external pre-audit in February.",
     "exposure": 29000,
     "target": "2027-03-22"
    },
    {
     "id": "R-032",
     "type": "Risk",
     "title": "MFA rollout resistance",
     "description": "Field staff without company phones may resist app-based MFA.",
     "category": "Other",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Nina Schulz",
     "raised": "2026-05-12",
     "mitigation": "FIDO keys for staff without phones; short how-to videos.",
     "exposure": 117000,
     "target": "2026-12-20"
    },
    {
     "id": "R-033",
     "type": "Risk",
     "title": "One security architect",
     "description": "Conditional Access design depends on one security architect.",
     "category": "Resource",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-06-04",
     "mitigation": "Partner on retainer for peak weeks; design documented.",
     "exposure": 29000,
     "target": "2026-11-06"
    },
    {
     "id": "R-034",
     "type": "Risk",
     "title": "Legacy apps without modern auth",
     "description": "Three legacy apps do not support modern authentication.",
     "category": "Technical",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Rachel Wu",
     "raised": "2026-06-27",
     "mitigation": "App proxy for two; the third is replaced in Q2.",
     "exposure": null,
     "target": "2026-12-03"
    },
    {
     "id": "R-035",
     "type": "Risk",
     "title": "E5 licence uplift cost",
     "description": "Moving to E5 security licences exceeds the planned budget.",
     "category": "Financial",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Open",
     "owner": "Felix Braun",
     "raised": "2026-07-20",
     "mitigation": "Licences only for privileged and high-risk users in phase 1.",
     "exposure": 29000,
     "target": "2027-01-03"
    },
    {
     "id": "R-036",
     "type": "Risk",
     "title": "Hardware keys back-ordered",
     "description": "Delivery of 400 hardware security keys is delayed by the supplier.",
     "category": "Supply Chain",
     "likelihood": "High",
     "impact": "High",
     "rating": "Critical",
     "status": "Resolved",
     "owner": "Nina Schulz",
     "raised": "2026-08-12",
     "mitigation": "Second supplier qualified; temporary app-based MFA for affected users.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-05-14",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "David Vance"
    }
   ],
   "decisions": [
    {
     "number": "D-001",
     "date": "2026-04-22",
     "title": "Pilot with one portfolio before company-wide rollout",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Limits support load and gives real usage data before scaling.",
     "linked": "",
     "status": "Recorded"
    },
    {
     "number": "D-002",
     "date": "2026-05-29",
     "title": "Keep all project data inside our Microsoft 365 tenant",
     "decidedBy": "Head of PMO",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "No new vendor database to secure or audit; uses existing SharePoint permissions.",
     "linked": "CR-01",
     "status": "Recorded"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 515000,
     "submitted": "2026-11-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 65,
     "engagement": 4
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 60,
     "engagement": 4
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Green",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 55,
     "engagement": 3
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 4
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 3
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 5
    },
    {
     "month": "2026-05",
     "submitted": "2026-06-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 5
    },
    {
     "month": "2026-04",
     "submitted": "2026-05-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 5
    }
   ],
   "team": [
    {
     "person": "Rachel Wu",
     "role": "Project Leader",
     "fte": [
      55,
      50,
      55,
      50,
      55,
      50
     ]
    },
    {
     "person": "Felix Braun",
     "role": "Deputy",
     "fte": [
      10,
      25,
      10,
      20,
      20,
      20
     ]
    },
    {
     "person": "Rafael Fernandes",
     "role": "Integration Specialist",
     "fte": [
      20,
      20,
      20,
      20,
      20,
      25
     ]
    },
    {
     "person": "Chloe Laurent",
     "role": "UX Designer",
     "fte": [
      20,
      20,
      20,
      10,
      25,
      20
     ]
    },
    {
     "person": "Ingrid Eriksen",
     "role": "Business Analyst",
     "fte": [
      25,
      20,
      25,
      20,
      20,
      20
     ]
    }
   ]
  },
  {
   "id": 5,
   "number": "OPS-301",
   "name": "Warehouse Barcode Scanning & Pick-and-Pack Automation",
   "type": "PRO",
   "portfolio": "Operations & Supply Chain",
   "status": "Running",
   "phase": "Execution",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "High",
   "lead": "Devon Clark",
   "sponsor": "Marcus Brody",
   "sponsorTitle": "Director of Supply Chain",
   "deputy": null,
   "start": "2026-06-06",
   "end": "2027-04-26",
   "erp": "PRO.2026.128",
   "rag": {
    "overall": "Yellow",
    "timeline": "Yellow",
    "budget": "Green",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Timeline flagged Yellow: supplier deliveries are two weeks late; recovery plan agreed with the sponsor.",
   "goal": "Deliver the Warehouse Barcode Scanning & Pick-and-Pack Automation programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": 45,
   "engagement": 3,
   "riskExposure": 183400,
   "financials": {
    "opexBudget": 713000,
    "opexActual": 352780,
    "opexPlanYear": 391000,
    "opexActualYtd": 256050,
    "capexBudget": 437000,
    "capexActual": 216220,
    "capexPlanYear": 230000,
    "capexActualYtd": 153630
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "OPS-301-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-06-27",
     "forecast": "2026-06-27",
     "actual": "2026-06-27",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-301-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-08-02",
     "forecast": "2026-08-02",
     "actual": "2026-08-02",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-301-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-09-09",
     "forecast": "2026-09-09",
     "actual": "2026-09-09",
     "status": "Completed",
     "show": false
    },
    {
     "id": "OPS-301-M04",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-10-14",
     "forecast": "2026-10-14",
     "actual": "2026-10-14",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-301-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-11-19",
     "forecast": "2026-11-19",
     "actual": "2026-11-17",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-301-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-12-25",
     "forecast": "2027-01-01",
     "actual": null,
     "status": "At Risk",
     "show": false
    },
    {
     "id": "OPS-301-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-02-01",
     "forecast": "2027-02-15",
     "actual": null,
     "status": "Delayed",
     "show": true
    },
    {
     "id": "OPS-301-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-03-06",
     "forecast": "2027-03-06",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "OPS-301-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-04-11",
     "forecast": "2027-04-11",
     "actual": null,
     "status": "Not Started",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-041",
     "type": "Issue",
     "title": "Label printers incompatible",
     "description": "The installed label printers do not support the new barcode format.",
     "category": "Technical",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Mitigating",
     "owner": "Devon Clark",
     "raised": "2026-06-21",
     "mitigation": "Firmware update tested; replacement for 6 old printers budgeted.",
     "exposure": 61000,
     "target": "2027-02-03"
    },
    {
     "id": "R-042",
     "type": "Risk",
     "title": "Handheld licence cost increase",
     "description": "The handheld OS licence price rises at renewal.",
     "category": "Financial",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-07-14",
     "mitigation": "Three-year price lock negotiated with the reseller.",
     "exposure": 153000,
     "target": "2026-12-15"
    },
    {
     "id": "R-043",
     "sponsorAttention": true,
     "type": "Risk",
     "title": "Hardware lead times for scanners",
     "description": "Lead time for scanners has increased to 14 weeks; the second site may start late.",
     "category": "Supply Chain",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-08-06",
     "mitigation": "Phase the rollout: site A first with available devices.",
     "exposure": 153000,
     "target": "2026-11-18"
    },
    {
     "id": "R-044",
     "type": "Risk",
     "title": "Peak season freeze",
     "description": "No changes allowed in the warehouse during the December peak season.",
     "category": "Schedule",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Resolved",
     "owner": "Devon Clark",
     "raised": "2026-08-29",
     "mitigation": "Go-live planned for 12 January after the freeze.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-07-16",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Marcus Brody"
    },
    {
     "number": "CR-02",
     "date": "2026-09-05",
     "title": "Add Power BI executive dashboard",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Portfolio owner",
     "requestedBy": "Marcus Brody"
    }
   ],
   "decisions": [
    {
     "number": "D-001",
     "date": "2026-06-26",
     "title": "Pilot with one portfolio before company-wide rollout",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Limits support load and gives real usage data before scaling.",
     "linked": "",
     "status": "Recorded"
    },
    {
     "number": "D-002",
     "date": "2026-07-31",
     "title": "Keep all project data inside our Microsoft 365 tenant",
     "decidedBy": "Head of PMO",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "No new vendor database to secure or audit; uses existing SharePoint permissions.",
     "linked": "CR-01",
     "status": "Recorded"
    },
    {
     "number": "D-003",
     "date": "2026-09-05",
     "title": "Status reports due by the 5th working day",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Gives Project Leaders month-end close while keeping reviews current.",
     "linked": "",
     "status": "Recorded"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 1150000,
     "submitted": "2026-11-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 3
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 3
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 3
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Green",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Yellow",
     "outputPct": 25,
     "engagement": 3
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 3
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 15,
     "engagement": 4
    }
   ],
   "team": [
    {
     "person": "Devon Clark",
     "role": "Project Leader",
     "fte": [
      10,
      15,
      10,
      10,
      10,
      10
     ]
    },
    {
     "person": "Kenji Sato",
     "role": "Developer",
     "fte": [
      35,
      30,
      30,
      35,
      30,
      30
     ]
    },
    {
     "person": "Anna Berg",
     "role": "Test Analyst",
     "fte": [
      45,
      40,
      40,
      40,
      45,
      40
     ]
    },
    {
     "person": "Nina Schulz",
     "role": "Business Analyst",
     "fte": [
      30,
      20,
      35,
      30,
      30,
      30
     ]
    }
   ]
  },
  {
   "id": 6,
   "number": "LOG-302",
   "name": "Regional Delivery Fleet GPS Routing & Telematics",
   "type": "PRO",
   "portfolio": "Operations & Supply Chain",
   "status": "Running",
   "phase": "Launch",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "Medium",
   "lead": "Liam O'Connor",
   "sponsor": "Marcus Brody",
   "sponsorTitle": "Director of Supply Chain",
   "deputy": "James Okafor",
   "start": "2026-04-16",
   "end": "2027-02-11",
   "erp": "PRO.2026.135",
   "rag": {
    "overall": "Green",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Green",
    "scope": "Green"
   },
   "ragReason": null,
   "goal": "Deliver the Regional Delivery Fleet GPS Routing & Telematics programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": 75,
   "engagement": 4,
   "riskExposure": 44700,
   "financials": {
    "opexBudget": 396800,
    "opexActual": 274040,
    "opexPlanYear": 217600,
    "opexActualYtd": 198900,
    "capexBudget": 243200,
    "capexActual": 167960,
    "capexPlanYear": 128000,
    "capexActualYtd": 119340
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "LOG-302-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-05-07",
     "forecast": "2026-05-07",
     "actual": "2026-05-07",
     "status": "Completed",
     "show": true
    },
    {
     "id": "LOG-302-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-06-09",
     "forecast": "2026-06-09",
     "actual": "2026-06-09",
     "status": "Completed",
     "show": true
    },
    {
     "id": "LOG-302-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-07-13",
     "forecast": "2026-07-13",
     "actual": "2026-07-13",
     "status": "Completed",
     "show": false
    },
    {
     "id": "LOG-302-M04",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-08-15",
     "forecast": "2026-08-15",
     "actual": "2026-08-15",
     "status": "Completed",
     "show": true
    },
    {
     "id": "LOG-302-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-09-18",
     "forecast": "2026-09-18",
     "actual": "2026-09-18",
     "status": "Completed",
     "show": true
    },
    {
     "id": "LOG-302-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-10-20",
     "forecast": "2026-10-20",
     "actual": "2026-10-20",
     "status": "Completed",
     "show": false
    },
    {
     "id": "LOG-302-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2026-11-22",
     "forecast": "2026-11-22",
     "actual": "2026-11-17",
     "status": "Completed",
     "show": true
    },
    {
     "id": "LOG-302-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2026-12-25",
     "forecast": "2026-12-25",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "LOG-302-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-01-27",
     "forecast": "2027-01-27",
     "actual": null,
     "status": "On Track",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-051",
     "type": "Risk",
     "title": "Driver consent for tracking",
     "description": "Driver representatives must approve GPS tracking during working hours.",
     "category": "External",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Felix Braun",
     "raised": "2026-05-03",
     "mitigation": "Privacy concept presented; tracking off outside shifts.",
     "exposure": 149000,
     "target": "2027-02-28"
    },
    {
     "id": "R-052",
     "type": "Risk",
     "title": "Map data licence terms",
     "description": "The routing map provider changes licence terms for commercial fleets.",
     "category": "Commercial",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Open",
     "owner": "James Okafor",
     "raised": "2026-05-26",
     "mitigation": "Price confirmed for two years; exit clause agreed.",
     "exposure": 149000,
     "target": "2026-12-08"
    },
    {
     "id": "R-053",
     "type": "Risk",
     "title": "Telematics box installation slots",
     "description": "Workshop capacity for installing telematics boxes is limited.",
     "category": "Schedule",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "James Okafor",
     "raised": "2026-06-18",
     "mitigation": "Installation during regular service visits.",
     "exposure": 149000,
     "target": "2027-01-18"
    },
    {
     "id": "R-054",
     "type": "Risk",
     "title": "Dispatcher adoption",
     "description": "Dispatchers may keep planning routes manually.",
     "category": "Resource",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Resolved",
     "owner": "Nina Schulz",
     "raised": "2026-07-11",
     "mitigation": "Dispatcher champions; daily route comparison report.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-05-28",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Marcus Brody"
    },
    {
     "number": "CR-02",
     "date": "2026-07-17",
     "title": "Add Power BI executive dashboard",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "Marcus Brody"
    },
    {
     "number": "CR-03",
     "date": "2026-09-06",
     "title": "Shift go-live by two weeks for peak season",
     "category": "Schedule",
     "impact": "No cost impact, +2 weeks",
     "status": "Approved",
     "requestedBy": "Marcus Brody"
    }
   ],
   "decisions": [
    {
     "number": "D-001",
     "date": "2026-05-08",
     "title": "Pilot with one portfolio before company-wide rollout",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Limits support load and gives real usage data before scaling.",
     "linked": "",
     "status": "Recorded"
    },
    {
     "number": "D-002",
     "date": "2026-06-12",
     "title": "Keep all project data inside our Microsoft 365 tenant",
     "decidedBy": "Head of PMO",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "No new vendor database to secure or audit; uses existing SharePoint permissions.",
     "linked": "CR-01",
     "status": "Recorded"
    },
    {
     "number": "D-003",
     "date": "2026-07-17",
     "title": "Status reports due by the 5th working day",
     "decidedBy": "Steering Committee",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "Gives Project Leaders month-end close while keeping reviews current.",
     "linked": "",
     "status": "Recorded"
    },
    {
     "number": "D-004",
     "date": "2026-08-21",
     "title": "Add health radar to monthly portfolio reviews",
     "decidedBy": "Head of PMO",
     "context": "Several options were discussed in the project board.",
     "options": "1) Proceed as planned. 2) Phase the rollout. 3) Defer.",
     "rationale": "More signal than RAG alone without full earned-value admin.",
     "linked": "",
     "status": "Draft"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-11",
     "submitted": null,
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 75,
     "engagement": 4
    },
    {
     "month": "2026-10",
     "eac": 614000,
     "submitted": "2026-11-04",
     "overall": "Green",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 65,
     "engagement": 3
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 60,
     "engagement": 4
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 4
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 4
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 3
    },
    {
     "month": "2026-05",
     "submitted": "2026-06-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 4
    },
    {
     "month": "2026-04",
     "submitted": "2026-05-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 4
    }
   ],
   "team": [
    {
     "person": "Liam O'Connor",
     "role": "Project Leader",
     "fte": [
      40,
      40,
      45,
      30,
      40,
      40
     ]
    },
    {
     "person": "James Okafor",
     "role": "Deputy",
     "fte": [
      20,
      10,
      10,
      20,
      20,
      20
     ]
    },
    {
     "person": "Olivia White",
     "role": "Change Manager",
     "fte": [
      35,
      30,
      30,
      30,
      20,
      30
     ]
    },
    {
     "person": "Hannah Novak",
     "role": "Trainer",
     "fte": [
      20,
      25,
      10,
      25,
      20,
      20
     ]
    },
    {
     "person": "Rafael Fernandes",
     "role": "Integration Specialist",
     "fte": [
      35,
      30,
      30,
      30,
      35,
      30
     ]
    }
   ]
  },
  {
   "id": 7,
   "number": "ENG-501",
   "name": "Next-Gen Compact Sensor Hardware Prototyping",
   "type": "RES",
   "portfolio": "Product Engineering",
   "status": "Running",
   "phase": "Prototype",
   "phases": [
    "Idea",
    "Feasibility",
    "Prototype",
    "Validation",
    "Transfer"
   ],
   "priority": "High",
   "lead": "Henrik Lindqvist",
   "sponsor": "Dr. Aris Thorne",
   "sponsorTitle": "VP Product Engineering",
   "deputy": null,
   "start": "2025-12-06",
   "end": "2027-06-30",
   "erp": "RES.2026.142",
   "rag": {
    "overall": "Yellow",
    "timeline": "Yellow",
    "budget": "Yellow",
    "resources": "Green",
    "scope": "Green"
   },
   "ragReason": "Timeline flagged Yellow: supplier deliveries are two weeks late; recovery plan agreed with the sponsor.",
   "goal": "Deliver the Next-Gen Compact Sensor Hardware Prototyping programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": 50,
   "engagement": 4,
   "riskExposure": 377300,
   "financials": {
    "opexBudget": 1116000,
    "opexActual": 658440,
    "opexPlanYear": 612000,
    "opexActualYtd": 477900,
    "capexBudget": 684000,
    "capexActual": 403560,
    "capexPlanYear": 360000,
    "capexActualYtd": 286740
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "ENG-501-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-01-13",
     "forecast": "2026-01-13",
     "actual": "2026-01-13",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ENG-501-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-03-15",
     "forecast": "2026-03-15",
     "actual": "2026-03-15",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ENG-501-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-05-19",
     "forecast": "2026-05-19",
     "actual": "2026-05-19",
     "status": "Completed",
     "show": false
    },
    {
     "id": "ENG-501-M04",
     "name": "Gate: Prototype approval",
     "type": "Gate",
     "baseline": "2026-07-22",
     "forecast": "2026-07-22",
     "actual": "2026-07-22",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ENG-501-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-09-24",
     "forecast": "2026-09-24",
     "actual": "2026-09-24",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ENG-501-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-11-26",
     "forecast": "2026-12-10",
     "actual": null,
     "status": "Delayed",
     "show": false
    },
    {
     "id": "ENG-501-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-01-28",
     "forecast": "2027-02-12",
     "actual": null,
     "status": "Delayed",
     "show": true
    },
    {
     "id": "ENG-501-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-03-31",
     "forecast": "2027-03-31",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "ENG-501-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-06-04",
     "forecast": "2027-06-18",
     "actual": null,
     "status": "Delayed",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-061",
     "type": "Issue",
     "title": "Firmware lead leaves end of quarter",
     "description": "The firmware lead leaves at the end of the quarter.",
     "category": "Resource",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Open",
     "owner": "Henrik Lindqvist",
     "raised": "2025-12-21",
     "mitigation": "Contractor onboarded; knowledge transfer sessions weekly.",
     "exposure": 94000
    },
    {
     "id": "R-062",
     "type": "Risk",
     "title": "Radio certification rules changing",
     "description": "New radio equipment rules apply from next year and may require retesting.",
     "category": "Regulatory",
     "likelihood": "Low",
     "impact": "High",
     "rating": "Medium",
     "status": "Monitoring",
     "owner": "Henrik Lindqvist",
     "raised": "2026-01-13",
     "mitigation": "Certification lab booked early; design follows the new limits.",
     "exposure": 945000,
     "target": "2026-12-27"
    },
    {
     "id": "R-063",
     "type": "Risk",
     "title": "Sensor chip supplier delay",
     "description": "The sensor chip supplier may deliver engineering samples late.",
     "category": "Supply Chain",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-02-06",
     "mitigation": "Two alternative chips evaluated; board supports both.",
     "exposure": null,
     "target": "2026-10-25"
    },
    {
     "id": "R-064",
     "type": "Risk",
     "title": "Test chamber availability",
     "description": "The climate test chamber is shared with two other product lines.",
     "category": "Schedule",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-02-28",
     "mitigation": "Chamber slots booked for February and March.",
     "exposure": 236000,
     "target": "2027-03-22"
    },
    {
     "id": "R-065",
     "sponsorAttention": true,
     "type": "Risk",
     "title": "Battery life below target",
     "description": "Prototype battery life is 14 months; target is 24 months.",
     "category": "Technical",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Open",
     "owner": "Felix Braun",
     "raised": "2026-03-21",
     "mitigation": "Power-saving firmware mode and smaller radio duty cycle.",
     "exposure": 236000,
     "target": "2026-12-20"
    },
    {
     "id": "R-066",
     "type": "Risk",
     "title": "Tooling cost above estimate",
     "description": "Injection-mould tooling quotes are 18 % above estimate.",
     "category": "Financial",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Resolved",
     "owner": "Nina Schulz",
     "raised": "2026-04-13",
     "mitigation": "Second quote requested; simplified housing design.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-01-15",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Dr. Aris Thorne"
    }
   ],
   "decisions": [],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 1908000,
     "submitted": "2026-11-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 4
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 3
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 4
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 4
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 4
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 4
    },
    {
     "month": "2026-05",
     "submitted": "2026-06-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 5
    },
    {
     "month": "2026-04",
     "submitted": "2026-05-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 15,
     "engagement": 3
    }
   ],
   "team": [
    {
     "person": "Henrik Lindqvist",
     "role": "Project Leader",
     "fte": [
      40,
      30,
      30,
      40,
      40,
      30
     ]
    },
    {
     "person": "Ingrid Eriksen",
     "role": "Business Analyst",
     "fte": [
      30,
      20,
      30,
      30,
      30,
      20
     ]
    },
    {
     "person": "Chloe Laurent",
     "role": "UX Designer",
     "fte": [
      45,
      40,
      30,
      30,
      40,
      45
     ]
    },
    {
     "person": "Lucia Moreno",
     "role": "Data Engineer",
     "fte": [
      20,
      25,
      25,
      20,
      20,
      10
     ]
    }
   ]
  },
  {
   "id": 8,
   "number": "ENG-502",
   "name": "Product Lifecycle Data Platform (PLM) Upgrade",
   "type": "PRO",
   "portfolio": "Product Engineering",
   "status": "Running",
   "phase": "Planning",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "Medium",
   "lead": "Felix Braun",
   "sponsor": "Dr. Aris Thorne",
   "sponsorTitle": "VP Product Engineering",
   "deputy": "Lucia Moreno",
   "start": "2026-07-04",
   "end": "2027-08-30",
   "erp": "PRO.2026.149",
   "rag": {
    "overall": "Green",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Green",
    "scope": "Green"
   },
   "ragReason": null,
   "goal": "Deliver the Product Lifecycle Data Platform (PLM) Upgrade programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": 35,
   "engagement": 5,
   "riskExposure": 76400,
   "financials": {
    "opexBudget": 589000,
    "opexActual": 210180,
    "opexPlanYear": 323000,
    "opexActualYtd": 152550,
    "capexBudget": 361000,
    "capexActual": 128820,
    "capexPlanYear": 190000,
    "capexActualYtd": 91530
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "ENG-502-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-08-01",
     "forecast": "2026-08-01",
     "actual": "2026-08-01",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ENG-502-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-09-18",
     "forecast": "2026-09-18",
     "actual": "2026-09-18",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ENG-502-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-11-02",
     "forecast": "2026-11-02",
     "actual": "2026-11-02",
     "status": "Completed",
     "show": false
    },
    {
     "id": "ENG-502-M04",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-12-19",
     "forecast": "2026-12-19",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "ENG-502-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2027-02-05",
     "forecast": "2027-02-05",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "ENG-502-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2027-03-21",
     "forecast": "2027-03-19",
     "actual": null,
     "status": "On Track",
     "show": false
    },
    {
     "id": "ENG-502-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-05-09",
     "forecast": "2027-05-09",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "ENG-502-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-06-25",
     "forecast": "2027-06-28",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "ENG-502-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-08-11",
     "forecast": "2027-08-14",
     "actual": null,
     "status": "Not Started",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-071",
     "type": "Risk",
     "title": "PLM key users busy with audits",
     "description": "Engineering key users are tied up with customer audits in Q1.",
     "category": "Resource",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Mitigating",
     "owner": "Nina Schulz",
     "raised": "2026-07-19",
     "mitigation": "Testing spread over shorter sessions; deputies named.",
     "exposure": 48000,
     "target": "2026-11-06"
    },
    {
     "id": "R-072",
     "type": "Risk",
     "title": "CAD data migration quality",
     "description": "Old CAD files have broken references that block the migration.",
     "category": "Quality",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Felix Braun",
     "raised": "2026-08-11",
     "mitigation": "Automated reference check; clean-up sprint before migration.",
     "exposure": 190000,
     "target": "2026-12-03"
    },
    {
     "id": "R-073",
     "type": "Risk",
     "title": "PLM subscription cost",
     "description": "Subscription cost rises with the number of external supplier users.",
     "category": "Financial",
     "likelihood": "Low",
     "impact": "High",
     "rating": "Medium",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-09-04",
     "mitigation": "Supplier access through the portal instead of named users.",
     "exposure": 190000,
     "target": "2027-01-03"
    },
    {
     "id": "R-074",
     "type": "Risk",
     "title": "Supplier portal adoption",
     "description": "Suppliers may keep sending drawings by e-mail.",
     "category": "Supply Chain",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Open",
     "owner": "Felix Braun",
     "raised": "2026-09-27",
     "mitigation": "Portal required in new purchase orders from April.",
     "exposure": null,
     "target": "2027-02-03"
    },
    {
     "id": "R-075",
     "type": "Risk",
     "title": "Engineering change freeze",
     "description": "A product launch requires an engineering change freeze in March.",
     "category": "Schedule",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Monitoring",
     "owner": "Lucia Moreno",
     "raised": "2026-10-19",
     "mitigation": "Cut-over moved to the week after the launch.",
     "exposure": 48000,
     "target": "2026-12-15"
    },
    {
     "id": "R-076",
     "type": "Risk",
     "title": "Integration with ERP item master",
     "description": "The PLM-to-ERP item interface is not yet proven at full data volume.",
     "category": "Technical",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Resolved",
     "owner": "Lucia Moreno",
     "raised": "2026-11-11",
     "mitigation": "Volume test with 200,000 items in the next release.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-08-13",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Dr. Aris Thorne"
    },
    {
     "number": "CR-02",
     "date": "2026-10-02",
     "title": "Add Power BI executive dashboard",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "Dr. Aris Thorne"
    }
   ],
   "decisions": [],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 950000,
     "submitted": "2026-11-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 5
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 5
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Yellow",
     "outputPct": 25,
     "engagement": 4
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 4
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 15,
     "engagement": 5
    }
   ],
   "team": [
    {
     "person": "Felix Braun",
     "role": "Project Leader",
     "fte": [
      10,
      15,
      10,
      15,
      10,
      10
     ]
    },
    {
     "person": "Lucia Moreno",
     "role": "Deputy",
     "fte": [
      30,
      30,
      30,
      30,
      30,
      30
     ]
    },
    {
     "person": "Giorgio Pellegrini",
     "role": "Solution Architect",
     "fte": [
      20,
      25,
      20,
      10,
      20,
      25
     ]
    },
    {
     "person": "Hannah Novak",
     "role": "Trainer",
     "fte": [
      10,
      10,
      20,
      25,
      20,
      20
     ]
    },
    {
     "person": "Yusuf Malik",
     "role": "Data Analyst",
     "fte": [
      10,
      10,
      15,
      0,
      10,
      10
     ]
    }
   ]
  },
  {
   "id": 9,
   "number": "FIN-601",
   "name": "Automated Accounts Payable & Invoice OCR",
   "type": "PRO",
   "portfolio": "Finance & Corporate",
   "status": "Running",
   "phase": "Launch",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "High",
   "lead": "Elena Garcia",
   "sponsor": "Elena Rostova",
   "sponsorTitle": "Finance Director",
   "deputy": "Sarah Jenkins",
   "start": "2026-03-19",
   "end": "2026-12-30",
   "erp": "PRO.2026.156",
   "rag": {
    "overall": "Green",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Green",
    "scope": "Green"
   },
   "ragReason": null,
   "goal": "Deliver the Automated Accounts Payable & Invoice OCR programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": 85,
   "engagement": 4,
   "riskExposure": 22600,
   "financials": {
    "opexBudget": 235600,
    "opexActual": 194060,
    "opexPlanYear": 129200,
    "opexActualYtd": 140850,
    "capexBudget": 144400,
    "capexActual": 118940,
    "capexPlanYear": 76000,
    "capexActualYtd": 84510
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "FIN-601-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-04-06",
     "forecast": "2026-04-06",
     "actual": "2026-04-06",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-05-10",
     "forecast": "2026-05-10",
     "actual": "2026-05-10",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-06-11",
     "forecast": "2026-06-11",
     "actual": "2026-06-11",
     "status": "Completed",
     "show": false
    },
    {
     "id": "FIN-601-M04",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-07-12",
     "forecast": "2026-07-12",
     "actual": "2026-07-12",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-08-13",
     "forecast": "2026-08-13",
     "actual": "2026-08-13",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-09-14",
     "forecast": "2026-09-14",
     "actual": "2026-09-14",
     "status": "Completed",
     "show": false
    },
    {
     "id": "FIN-601-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2026-10-15",
     "forecast": "2026-10-18",
     "actual": "2026-10-18",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2026-11-15",
     "forecast": "2026-11-15",
     "actual": "2026-11-15",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2026-12-17",
     "forecast": "2026-12-15",
     "actual": null,
     "status": "On Track",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-081",
     "type": "Risk",
     "title": "Scanner hardware for mailroom",
     "description": "Two high-volume scanners for the mailroom have long delivery times.",
     "category": "Supply Chain",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Mitigating",
     "owner": "Elena Garcia",
     "raised": "2026-04-03",
     "mitigation": "Rental scanners bridge the delivery gap.",
     "exposure": 28000,
     "target": "2026-11-18"
    },
    {
     "id": "R-082",
     "type": "Risk",
     "title": "Supplier e-invoice uptake",
     "description": "Many small suppliers still send paper invoices.",
     "category": "External",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Mitigating",
     "owner": "Elena Garcia",
     "raised": "2026-04-26",
     "mitigation": "Supplier letter and free e-invoice portal.",
     "exposure": 114000,
     "target": "2027-02-28"
    },
    {
     "id": "R-083",
     "type": "Risk",
     "title": "OCR accuracy on handwritten notes",
     "description": "OCR misreads handwritten notes on invoices.",
     "category": "Technical",
     "likelihood": "High",
     "impact": "Low",
     "rating": "Medium",
     "status": "Resolved",
     "owner": "Elena Garcia",
     "raised": "2026-05-21",
     "mitigation": "Manual review queue for invoices with notes.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-04-28",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Elena Rostova"
    },
    {
     "number": "CR-02",
     "date": "2026-06-19",
     "title": "Add Power BI executive dashboard",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "Elena Rostova"
    },
    {
     "number": "CR-03",
     "date": "2026-08-08",
     "title": "Shift go-live by two weeks for peak season",
     "category": "Schedule",
     "impact": "No cost impact, +2 weeks",
     "status": "Approved",
     "requestedBy": "Elena Rostova"
    }
   ],
   "decisions": [],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 365000,
     "submitted": "2026-11-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 85,
     "engagement": 4
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 75,
     "engagement": 3
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 70,
     "engagement": 3
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Yellow",
     "outputPct": 60,
     "engagement": 4
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 55,
     "engagement": 4
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 4
    },
    {
     "month": "2026-05",
     "submitted": "2026-06-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 4
    },
    {
     "month": "2026-04",
     "submitted": "2026-05-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 3
    }
   ],
   "team": [
    {
     "person": "Elena Garcia",
     "role": "Project Leader",
     "fte": [
      40,
      40,
      45,
      40,
      40,
      40
     ]
    },
    {
     "person": "Nina Schulz",
     "role": "Deputy",
     "fte": [
      20,
      20,
      20,
      25,
      10,
      10
     ]
    },
    {
     "person": "Priya Kumar",
     "role": "Developer",
     "fte": [
      30,
      20,
      30,
      30,
      30,
      30
     ]
    },
    {
     "person": "Olivia White",
     "role": "Change Manager",
     "fte": [
      20,
      25,
      20,
      25,
      20,
      20
     ]
    },
    {
     "person": "Giorgio Pellegrini",
     "role": "Solution Architect",
     "fte": [
      30,
      35,
      30,
      35,
      30,
      35
     ]
    }
   ]
  },
  {
   "id": 10,
   "number": "FIN-602",
   "name": "Group Consolidation & Close Acceleration",
   "type": "ORG",
   "portfolio": "Finance & Corporate",
   "status": "Running",
   "phase": "Planning",
   "phases": [
    "Idea",
    "Planning",
    "Execution",
    "Closing"
   ],
   "priority": "Medium",
   "lead": "Sarah Jenkins",
   "sponsor": "Elena Rostova",
   "sponsorTitle": "Finance Director",
   "deputy": "Nina Schulz",
   "start": "2026-08-01",
   "end": "2027-07-28",
   "erp": "ORG.2026.163",
   "rag": {
    "overall": "Green",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": null,
   "goal": "Deliver the Group Consolidation & Close Acceleration programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": 35,
   "engagement": 4,
   "riskExposure": 42000,
   "financials": {
    "opexBudget": 260400,
    "opexActual": 81840,
    "opexPlanYear": 142800,
    "opexActualYtd": 59400,
    "capexBudget": 159600,
    "capexActual": 50160,
    "capexPlanYear": 84000,
    "capexActualYtd": 35640
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "FIN-602-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-08-25",
     "forecast": "2026-08-25",
     "actual": "2026-08-25",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-602-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-10-04",
     "forecast": "2026-10-04",
     "actual": "2026-10-04",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-602-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-11-13",
     "forecast": "2026-11-13",
     "actual": "2026-11-13",
     "status": "Completed",
     "show": false
    },
    {
     "id": "FIN-602-M04",
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-12-23",
     "forecast": "2026-12-23",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "FIN-602-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2027-02-02",
     "forecast": "2027-02-02",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "FIN-602-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2027-03-11",
     "forecast": "2027-03-09",
     "actual": null,
     "status": "On Track",
     "show": false
    },
    {
     "id": "FIN-602-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-04-20",
     "forecast": "2027-04-23",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "FIN-602-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-06-01",
     "forecast": "2027-06-04",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "FIN-602-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-07-11",
     "forecast": "2027-07-14",
     "actual": null,
     "status": "Not Started",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-091",
     "type": "Risk",
     "title": "Year-end close overlaps go-live",
     "description": "Year-end close overlaps with the planned go-live.",
     "category": "Schedule",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Open",
     "owner": "Felix Braun",
     "raised": "2026-08-16",
     "mitigation": "Go-live after the annual close in February.",
     "exposure": 35000,
     "target": "2026-12-08"
    },
    {
     "id": "R-092",
     "type": "Risk",
     "title": "Subsidiary accountants trained late",
     "description": "Subsidiary accountants have little time for training before close.",
     "category": "Resource",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Mitigating",
     "owner": "Maya Kapoor",
     "raised": "2026-09-09",
     "mitigation": "Short e-learning modules and office hours.",
     "exposure": 140000,
     "target": "2027-01-18"
    },
    {
     "id": "R-093",
     "type": "Risk",
     "title": "Intercompany rules unclear",
     "description": "Intercompany matching rules differ between subsidiaries.",
     "category": "Other",
     "likelihood": "High",
     "impact": "Low",
     "rating": "Medium",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-10-01",
     "mitigation": "Group accounting manual updated; rules agreed in workshop.",
     "exposure": 20000
    },
    {
     "id": "R-094",
     "type": "Risk",
     "title": "Currency rate feed change",
     "description": "The bank changes the currency rate feed format next quarter.",
     "category": "Technical",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Resolved",
     "owner": "Nina Schulz",
     "raised": "2026-10-24",
     "mitigation": "Interface built to handle both formats.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-09-11",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Elena Rostova"
    }
   ],
   "decisions": [],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 416000,
     "submitted": "2026-11-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 4
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Yellow",
     "outputPct": 30,
     "engagement": 4
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 4
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 15,
     "engagement": 4
    }
   ],
   "team": [
    {
     "person": "Maya Kapoor",
     "role": "Project Leader",
     "fte": [
      20,
      20,
      30,
      30,
      35,
      30
     ]
    },
    {
     "person": "Kenji Sato",
     "role": "Developer",
     "fte": [
      20,
      30,
      35,
      30,
      35,
      20
     ]
    },
    {
     "person": "James Okafor",
     "role": "QA Lead",
     "fte": [
      25,
      25,
      10,
      10,
      25,
      25
     ]
    },
    {
     "person": "Yusuf Malik",
     "role": "Data Analyst",
     "fte": [
      10,
      20,
      10,
      10,
      20,
      20
     ]
    }
   ]
  },
  {
   "id": 11,
   "number": "DIG-701",
   "name": "Customer Data Platform & Consent Management",
   "type": "PRO",
   "portfolio": "Customer & Digital",
   "status": "Running",
   "phase": "Execution",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "High",
   "lead": "Tom Becker",
   "sponsor": "Jessica Miller",
   "sponsorTitle": "Commercial Director",
   "deputy": "Nina Schulz",
   "start": "2026-05-16",
   "end": "2027-04-12",
   "erp": "PRO.2026.170",
   "rag": {
    "overall": "Yellow",
    "timeline": "Green",
    "budget": "Yellow",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Timeline flagged Yellow: supplier deliveries are two weeks late; recovery plan agreed with the sponsor.",
   "goal": "Deliver the Customer Data Platform & Consent Management programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": 50,
   "engagement": 3,
   "riskExposure": 108800,
   "financials": {
    "opexBudget": 483600,
    "opexActual": 261020,
    "opexPlanYear": 265200,
    "opexActualYtd": 189450,
    "capexBudget": 296400,
    "capexActual": 159980,
    "capexPlanYear": 156000,
    "capexActualYtd": 113670
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "DIG-701-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-06-07",
     "forecast": "2026-06-07",
     "actual": "2026-06-07",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-701-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-07-14",
     "forecast": "2026-07-14",
     "actual": "2026-07-14",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-701-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-08-20",
     "forecast": "2026-08-20",
     "actual": "2026-08-20",
     "status": "Completed",
     "show": false
    },
    {
     "id": "DIG-701-M04",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-09-27",
     "forecast": "2026-09-27",
     "actual": "2026-09-27",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-701-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-11-02",
     "forecast": "2026-11-02",
     "actual": "2026-11-02",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-701-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-12-09",
     "forecast": "2026-12-12",
     "actual": null,
     "status": "On Track",
     "show": false
    },
    {
     "id": "DIG-701-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-01-15",
     "forecast": "2027-01-13",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "DIG-701-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-02-22",
     "forecast": "2027-02-22",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "DIG-701-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-03-28",
     "forecast": "2027-03-28",
     "actual": null,
     "status": "Not Started",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-101",
     "type": "Issue",
     "title": "Consent records incomplete",
     "description": "Consent history from the old newsletter tool is incomplete for 12 % of contacts.",
     "category": "Regulatory",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Mitigating",
     "owner": "Felix Braun",
     "raised": "2026-05-31",
     "mitigation": "Re-consent campaign before data is used in the platform.",
     "exposure": 27000,
     "target": "2026-12-27"
    },
    {
     "id": "R-102",
     "type": "Risk",
     "title": "One data engineer",
     "description": "Identity resolution depends on one data engineer.",
     "category": "Resource",
     "likelihood": "High",
     "impact": "Low",
     "rating": "Medium",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-06-23",
     "mitigation": "Partner engineer joins from January.",
     "exposure": 39000,
     "target": "2026-10-25"
    },
    {
     "id": "R-103",
     "type": "Risk",
     "title": "Duplicate customer profiles",
     "description": "Matching rules create duplicate profiles for shared e-mail addresses.",
     "category": "Quality",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-07-16",
     "mitigation": "Stricter matching rules and a weekly duplicate report.",
     "exposure": 68000,
     "target": "2027-03-22"
    },
    {
     "id": "R-104",
     "type": "Risk",
     "title": "Platform volume pricing",
     "description": "Platform price depends on profile volume, which may exceed the estimate.",
     "category": "Financial",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Mitigating",
     "owner": "Nina Schulz",
     "raised": "2026-08-08",
     "mitigation": "Archive inactive profiles after 24 months.",
     "exposure": 273000,
     "target": "2026-12-20"
    },
    {
     "id": "R-105",
     "type": "Risk",
     "title": "Marketing tool connector delay",
     "description": "The connector to the marketing tool is still in beta.",
     "category": "Technical",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-09-01",
     "mitigation": "Daily file export until the connector is released.",
     "exposure": null,
     "target": "2026-11-06"
    },
    {
     "id": "R-106",
     "type": "Risk",
     "title": "Data protection review",
     "description": "The data protection officer must approve each new data source.",
     "category": "Regulatory",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Resolved",
     "owner": "Nina Schulz",
     "raised": "2026-09-24",
     "mitigation": "Review slots planned per sprint.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-06-25",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Jessica Miller"
    },
    {
     "number": "CR-02",
     "date": "2026-08-14",
     "title": "Add Power BI executive dashboard",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Portfolio owner",
     "requestedBy": "Jessica Miller"
    }
   ],
   "decisions": [],
   "statusHistory": [
    {
     "month": "2026-11",
     "submitted": null,
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 3
    },
    {
     "month": "2026-10",
     "eac": 842000,
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 3
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 2
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Yellow",
     "outputPct": 30,
     "engagement": 2
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 3
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 2
    },
    {
     "month": "2026-05",
     "submitted": "2026-06-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 15,
     "engagement": 3
    }
   ],
   "team": [
    {
     "person": "Tom Becker",
     "role": "Project Leader",
     "fte": [
      55,
      55,
      50,
      50,
      50,
      50
     ]
    },
    {
     "person": "Nina Schulz",
     "role": "Deputy",
     "fte": [
      15,
      10,
      10,
      0,
      10,
      10
     ]
    },
    {
     "person": "Anna Berg",
     "role": "Test Analyst",
     "fte": [
      15,
      0,
      10,
      0,
      10,
      10
     ]
    },
    {
     "person": "Hannah Novak",
     "role": "Trainer",
     "fte": [
      25,
      25,
      20,
      20,
      20,
      20
     ]
    },
    {
     "person": "Ingrid Eriksen",
     "role": "Business Analyst",
     "fte": [
      0,
      10,
      10,
      10,
      10,
      10
     ]
    }
   ]
  },
  {
   "id": 12,
   "number": "OPS-303",
   "name": "Supplier Quality Portal",
   "type": "PRO",
   "portfolio": "Operations & Supply Chain",
   "status": "On Hold",
   "phase": "Concept",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "Low",
   "lead": "Liam O'Connor",
   "sponsor": "Marcus Brody",
   "sponsorTitle": "Director of Supply Chain",
   "deputy": null,
   "start": "2026-07-11",
   "end": "2027-04-30",
   "erp": "PRO.2026.177",
   "rag": {
    "overall": "Yellow",
    "timeline": "Yellow",
    "budget": "Green",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Timeline flagged Yellow: supplier deliveries are two weeks late; recovery plan agreed with the sponsor.",
   "goal": "Deliver the Supplier Quality Portal programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": 40,
   "engagement": 3,
   "riskExposure": 35800,
   "financials": {
    "opexBudget": 186000,
    "opexActual": 74400,
    "opexPlanYear": 102000,
    "opexActualYtd": 54000,
    "capexBudget": 114000,
    "capexActual": 45600,
    "capexPlanYear": 60000,
    "capexActualYtd": 32400
   },
   "lastFinanceUpdate": "2026-09-14",
   "milestones": [
    {
     "id": "OPS-303-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-07-27",
     "forecast": "2026-07-27",
     "actual": "2026-07-27",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-303-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-08-24",
     "forecast": "2026-08-24",
     "actual": "2026-08-24",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-303-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-09-21",
     "forecast": "2026-09-21",
     "actual": "2026-09-21",
     "status": "Completed",
     "show": false
    },
    {
     "id": "OPS-303-M04",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-10-18",
     "forecast": "2026-10-18",
     "actual": "2026-10-18",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-303-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-11-15",
     "forecast": "2026-11-15",
     "actual": "2026-11-15",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-303-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-12-12",
     "forecast": "2026-12-12",
     "actual": null,
     "status": "On Track",
     "show": false
    },
    {
     "id": "OPS-303-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-01-09",
     "forecast": "2027-01-16",
     "actual": null,
     "status": "At Risk",
     "show": true
    },
    {
     "id": "OPS-303-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-02-07",
     "forecast": "2027-02-21",
     "actual": null,
     "status": "Delayed",
     "show": true
    },
    {
     "id": "OPS-303-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-03-03",
     "forecast": "2027-03-03",
     "actual": null,
     "status": "On Track",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-111",
     "type": "Issue",
     "title": "Portal licence renewal",
     "description": "The supplier portal licence renews with a higher price while the project is on hold.",
     "category": "Financial",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Open",
     "owner": "Liam O'Connor",
     "raised": "2026-07-26",
     "mitigation": "Short-term renewal for six months only.",
     "exposure": 9000,
     "target": "2026-12-03"
    },
    {
     "id": "R-112",
     "type": "Risk",
     "title": "Supplier participation",
     "description": "Key suppliers may not register on the portal.",
     "category": "Supply Chain",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Open",
     "owner": "Liam O'Connor",
     "raised": "2026-08-18",
     "mitigation": "Registration part of the next supplier review.",
     "exposure": 22000,
     "target": "2027-01-03"
    },
    {
     "id": "R-113",
     "type": "Risk",
     "title": "Quality team capacity",
     "description": "Quality engineers are busy with a customer claim until spring.",
     "category": "Resource",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Open",
     "owner": "Liam O'Connor",
     "raised": "2026-09-11",
     "mitigation": "Restart planned when the claim is closed.",
     "exposure": 90000,
     "target": "2027-02-03"
    },
    {
     "id": "R-114",
     "type": "Risk",
     "title": "8D report template changes",
     "description": "The customer requires a new 8D report template.",
     "category": "Quality",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Liam O'Connor",
     "raised": "2026-10-03",
     "mitigation": "Template updated in the portal configuration.",
     "exposure": null,
     "target": "2026-12-15"
    },
    {
     "id": "R-115",
     "type": "Risk",
     "title": "ERP supplier master changes",
     "description": "Supplier master data changes in ERP may break portal logins.",
     "category": "Technical",
     "likelihood": "Low",
     "impact": "High",
     "rating": "Medium",
     "status": "Open",
     "owner": "Liam O'Connor",
     "raised": "2026-10-26",
     "mitigation": "Nightly sync check and alert.",
     "exposure": 90000,
     "target": "2026-11-18"
    },
    {
     "id": "R-116",
     "type": "Risk",
     "title": "Restart date unclear",
     "description": "The restart date depends on budget release.",
     "category": "Schedule",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Liam O'Connor",
     "raised": "2026-11-18",
     "mitigation": "Decision at the March steering committee.",
     "exposure": null,
     "target": "2027-02-28"
    },
    {
     "id": "R-117",
     "type": "Risk",
     "title": "Supplier data privacy terms",
     "description": "Portal terms must cover supplier contact data.",
     "category": "Regulatory",
     "likelihood": "Low",
     "impact": "Medium",
     "rating": "Low",
     "status": "Resolved",
     "owner": "Liam O'Connor",
     "raised": "2026-11-17",
     "mitigation": "Legal review of portal terms.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-08-20",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Marcus Brody"
    },
    {
     "number": "CR-02",
     "date": "2026-10-09",
     "title": "Add Power BI executive dashboard",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "Marcus Brody"
    },
    {
     "number": "CR-03",
     "date": "2026-11-17",
     "title": "Shift go-live by two weeks for peak season",
     "category": "Schedule",
     "impact": "No cost impact, +2 weeks",
     "status": "Approved",
     "requestedBy": "Marcus Brody"
    }
   ],
   "decisions": [],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 288000,
     "submitted": "2026-11-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 3
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 2
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Yellow",
     "outputPct": 30,
     "engagement": 3
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Green",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 2
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 15,
     "engagement": 2
    }
   ],
   "team": [
    {
     "person": "Liam O'Connor",
     "role": "Project Leader",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    },
    {
     "person": "Rafael Fernandes",
     "role": "Integration Specialist",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    },
    {
     "person": "Olivia White",
     "role": "Change Manager",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    },
    {
     "person": "Yusuf Malik",
     "role": "Data Analyst",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    }
   ]
  },
  {
   "id": 13,
   "number": "FAC-401",
   "name": "Central Distribution Center Mezzanine Expansion",
   "type": "ORG",
   "portfolio": "Operations & Supply Chain",
   "active": false,
   "status": "Closed",
   "lessonsLearned": "Book the racking supplier and the fire-safety inspection together: the separate inspection slot cost two weeks. Night-shift installation kept picking running at full speed - plan it that way from the start. Agree the as-built drawing format with Facilities before the build, not after.",
   "phase": "Closing",
   "phases": [
    "Idea",
    "Planning",
    "Execution",
    "Closing"
   ],
   "priority": "Medium",
   "lead": "Sarah Jenkins",
   "sponsor": "Michael Chang",
   "sponsorTitle": "COO",
   "deputy": "Devon Clark",
   "start": "2025-11-01",
   "end": "2026-10-28",
   "erp": "ORG.2026.184",
   "rag": {
    "overall": "Green",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Green",
    "scope": "Green"
   },
   "ragReason": null,
   "goal": "Deliver the Central Distribution Center Mezzanine Expansion programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": 100,
   "engagement": 4,
   "riskExposure": 0,
   "financials": {
    "opexBudget": 837000,
    "opexActual": 820260,
    "opexPlanYear": 459000,
    "opexActualYtd": 595350,
    "capexBudget": 513000,
    "capexActual": 502740,
    "capexPlanYear": 270000,
    "capexActualYtd": 357210
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "FAC-401-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2025-11-25",
     "forecast": "2025-11-25",
     "actual": "2025-11-25",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FAC-401-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-01-04",
     "forecast": "2026-01-04",
     "actual": "2026-01-04",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FAC-401-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-02-14",
     "forecast": "2026-02-14",
     "actual": "2026-02-14",
     "status": "Completed",
     "show": false
    },
    {
     "id": "FAC-401-M04",
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-03-23",
     "forecast": "2026-03-23",
     "actual": "2026-03-23",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FAC-401-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-05-04",
     "forecast": "2026-05-04",
     "actual": "2026-05-04",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FAC-401-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-06-13",
     "forecast": "2026-06-13",
     "actual": "2026-06-13",
     "status": "Completed",
     "show": false
    },
    {
     "id": "FAC-401-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2026-07-23",
     "forecast": "2026-07-23",
     "actual": "2026-07-23",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FAC-401-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2026-09-02",
     "forecast": "2026-08-30",
     "actual": "2026-08-30",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FAC-401-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2026-10-11",
     "forecast": "2026-10-11",
     "actual": "2026-10-11",
     "status": "Completed",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-121",
     "type": "Risk",
     "title": "Floor load capacity",
     "description": "The mezzanine needs proof of floor load capacity before use.",
     "category": "Technical",
     "likelihood": "High",
     "impact": "High",
     "rating": "Critical",
     "status": "Closed",
     "owner": "Nina Schulz",
     "raised": "2025-11-16",
     "mitigation": "Structural engineer certified the load; inspection passed.",
     "exposure": null
    },
    {
     "id": "R-122",
     "type": "Risk",
     "title": "Building permit timing",
     "description": "The building permit took longer than planned.",
     "category": "External",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Closed",
     "owner": "Sarah Jenkins",
     "raised": "2025-12-09",
     "mitigation": "Permit granted; work finished within the season.",
     "exposure": null
    },
    {
     "id": "R-123",
     "type": "Risk",
     "title": "Contractor availability",
     "description": "The steel contractor had limited crews in summer.",
     "category": "Resource",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Closed",
     "owner": "Felix Braun",
     "raised": "2026-01-01",
     "mitigation": "Weekend shifts agreed; completed on time.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2025-12-11",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Michael Chang"
    }
   ],
   "decisions": [],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 1337000,
     "submitted": "2026-11-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 100,
     "engagement": 4
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Green",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 90,
     "engagement": 5
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-04",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 80,
     "engagement": 5
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 70,
     "engagement": 4
    },
    {
     "month": "2026-07",
     "submitted": "2026-08-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 60,
     "engagement": 3
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 5
    },
    {
     "month": "2026-05",
     "submitted": "2026-06-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 5
    },
    {
     "month": "2026-04",
     "submitted": "2026-05-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 4
    }
   ],
   "team": [
    {
     "person": "Sarah Jenkins",
     "role": "Project Leader",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    },
    {
     "person": "Rafael Fernandes",
     "role": "Integration Specialist",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    },
    {
     "person": "Priya Kumar",
     "role": "Developer",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    },
    {
     "person": "Chloe Laurent",
     "role": "UX Designer",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    }
   ]
  },
  {
   "id": 14,
   "number": "DIG-702",
   "name": "AI Service Desk Assistant Pilot",
   "type": "RES",
   "portfolio": "Customer & Digital",
   "status": "Not Started",
   "phase": "Idea",
   "phases": [
    "Idea",
    "Feasibility",
    "Prototype",
    "Validation",
    "Transfer"
   ],
   "priority": "Medium",
   "lead": "Maya Kapoor",
   "sponsor": "David Vance",
   "sponsorTitle": "VP Technology & Risk",
   "deputy": "Sarah Jenkins",
   "start": "2026-12-19",
   "end": "2027-06-30",
   "erp": "RES.2026.191",
   "rag": {
    "overall": "Unclear",
    "timeline": "Unclear",
    "budget": "Unclear",
    "resources": "Unclear",
    "scope": "Unclear"
   },
   "ragReason": null,
   "goal": "Deliver the AI Service Desk Assistant Pilot programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Design signed off and build sprint 3 completed; key users from two sites nominated for testing.",
   "nextSteps": "Complete system testing, run UAT with key users from two sites, and prepare the go-live readiness review.",
   "outputPct": null,
   "engagement": null,
   "riskExposure": 0,
   "financials": {
    "opexBudget": 161200,
    "opexActual": 0,
    "opexPlanYear": 88400,
    "opexActualYtd": 0,
    "capexBudget": 98800,
    "capexActual": 0,
    "capexPlanYear": 52000,
    "capexActualYtd": 0
   },
   "lastFinanceUpdate": "2026-11-15",
   "milestones": [
    {
     "id": "DIG-702-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-12-31",
     "forecast": "2026-12-31",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "DIG-702-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2027-01-22",
     "forecast": "2027-01-22",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "DIG-702-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2027-02-13",
     "forecast": "2027-02-13",
     "actual": null,
     "status": "On Track",
     "show": false
    },
    {
     "id": "DIG-702-M04",
     "name": "Gate: Prototype approval",
     "type": "Gate",
     "baseline": "2027-03-04",
     "forecast": "2027-03-04",
     "actual": null,
     "status": "On Track",
     "show": true
    },
    {
     "id": "DIG-702-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2027-03-25",
     "forecast": "2027-03-25",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "DIG-702-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2027-04-16",
     "forecast": "2027-04-19",
     "actual": null,
     "status": "Not Started",
     "show": false
    },
    {
     "id": "DIG-702-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-05-09",
     "forecast": "2027-05-12",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "DIG-702-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-05-30",
     "forecast": "2027-05-30",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "DIG-702-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-06-21",
     "forecast": "2027-06-19",
     "actual": null,
     "status": "Not Started",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-131",
     "type": "Risk",
     "title": "AI use policy not approved",
     "description": "The company AI use policy is not yet approved.",
     "category": "Regulatory",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Maya Kapoor",
     "raised": "2026-11-17",
     "mitigation": "Pilot limited to internal knowledge articles until approval.",
     "exposure": null,
     "target": "2026-12-08"
    },
    {
     "id": "R-132",
     "type": "Risk",
     "title": "Knowledge base quality",
     "description": "Many service desk articles are outdated.",
     "category": "Quality",
     "likelihood": "Low",
     "impact": "Low",
     "rating": "Low",
     "status": "Monitoring",
     "owner": "Felix Braun",
     "raised": "2026-11-17",
     "mitigation": "Article clean-up sprint before the pilot.",
     "exposure": null,
     "target": "2027-01-18"
    },
    {
     "id": "R-133",
     "type": "Risk",
     "title": "Service desk staff time",
     "description": "Service desk staff have little time to review AI answers.",
     "category": "Resource",
     "likelihood": "Medium",
     "impact": "Low",
     "rating": "Low",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-11-17",
     "mitigation": "Review only answers with low confidence.",
     "exposure": null
    },
    {
     "id": "R-134",
     "type": "Risk",
     "title": "Answer accuracy",
     "description": "The assistant may give wrong answers for rare issues.",
     "category": "Technical",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Resolved",
     "owner": "Nina Schulz",
     "raised": "2026-11-17",
     "mitigation": "Hand-over to an agent when confidence is low; feedback button.",
     "exposure": null
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-11-17",
     "title": "Extend scope to site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "David Vance"
    },
    {
     "number": "CR-02",
     "date": "2026-11-17",
     "title": "Add Power BI executive dashboard",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "David Vance"
    }
   ],
   "decisions": [],
   "statusHistory": [],
   "team": [
    {
     "person": "Maya Kapoor",
     "role": "Project Leader",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    },
    {
     "person": "Rafael Fernandes",
     "role": "Integration Specialist",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    },
    {
     "person": "Ingrid Eriksen",
     "role": "Business Analyst",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    },
    {
     "person": "James Okafor",
     "role": "QA Lead",
     "fte": [
      0,
      0,
      0,
      0,
      0,
      0
     ]
    }
   ]
  }
 ]
};
/* Strategy layer (v1.3.0+, optional module) -- mock strategies, objectives, initiatives and project links. */
window.PPM_DEMO_DATA.strategy = {
 "mode": "primary",
 "nodes": [
  { "id": 1, "nodeType": "Strategy", "strategyType": "Corporate", "title": "Operational Excellence 2026–2028", "code": "S-OPS", "ownerName": "Michael Chang", "deputyName": "Sarah Jenkins", "periodStart": "2026-03-01", "periodEnd": "2029-02-28", "description": "Run the business on modern, secure systems and cut the cost of every order we ship." },
  { "id": 11, "parentId": 1, "nodeType": "Objective", "title": "Modernise core business systems", "code": "O-11", "ownerName": "David Vance", "deputyName": "Rachel Wu", "ownerAssessment": "At risk", "successMeasure": "Legacy systems retired", "target": "4 of 6 by end of 2027", "description": "Replace end-of-life ERP, finance and collaboration systems with cloud services." },
  { "id": 111, "parentId": 11, "nodeType": "Initiative", "title": "Cloud ERP & finance platform", "ownerName": "Elena Rostova", "ownerAssessment": "On track", "successMeasure": "Sites live on cloud ERP", "target": "All 3 warehouses by Q2 2027" },
  { "id": 112, "parentId": 11, "nodeType": "Initiative", "title": "Secure digital workplace", "ownerName": "David Vance", "ownerAssessment": "On track", "successMeasure": "Zero-trust controls in place", "target": "100% of staff by Q1 2027" },
  { "id": 12, "parentId": 1, "nodeType": "Objective", "title": "Faster, lower-cost fulfilment", "code": "O-12", "ownerName": "Marcus Brody", "ownerAssessment": "On track", "successMeasure": "Cost per order line", "target": "-12% vs 2025" },
  { "id": 13, "parentId": 1, "nodeType": "Objective", "title": "Month-end close in 5 days", "code": "O-13", "ownerName": "Elena Rostova", "ownerAssessment": "On track", "successMeasure": "Working days to close", "target": "5 days by Q4 2027" },
  { "id": 14, "parentId": 1, "nodeType": "Objective", "title": "Cut site energy use by 15%", "code": "O-14", "ownerName": "Michael Chang", "successMeasure": "kWh per m²", "target": "-15% vs 2025" },
  { "id": 2, "nodeType": "Strategy", "strategyType": "Corporate", "title": "Customer-Centric Growth 2026–2028", "code": "S-CUS", "ownerName": "Jessica Miller", "deputyName": "Tom Becker", "periodStart": "2026-03-01", "periodEnd": "2029-02-28", "description": "Make it easy for B2B customers to order, track and get help without calling us." },
  { "id": 21, "parentId": 2, "nodeType": "Objective", "title": "B2B self-service ordering", "code": "O-21", "ownerName": "Jessica Miller", "ownerAssessment": "Off track", "successMeasure": "Orders placed online", "target": "60% by end of 2027" },
  { "id": 22, "parentId": 2, "nodeType": "Objective", "title": "Trusted customer data", "code": "O-22", "ownerName": "Jessica Miller", "deputyName": "Tom Becker", "ownerAssessment": "At risk", "successMeasure": "Customer records with valid consent", "target": "95%" },
  { "id": 23, "parentId": 2, "nodeType": "Objective", "title": "AI-assisted customer service", "code": "O-23", "ownerName": "David Vance", "successMeasure": "Tickets solved without an agent", "target": "30%" },
  { "id": 3, "nodeType": "Strategy", "strategyType": "Functional", "portfolio": "Product Engineering", "title": "Product Engineering Roadmap 2026–2027", "code": "S-ENG", "ownerName": "Dr. Aris Thorne", "periodStart": "2026-03-01", "periodEnd": "2028-02-29" },
  { "id": 31, "parentId": 3, "nodeType": "Objective", "title": "Next-generation sensor platform", "code": "O-31", "ownerName": "Dr. Aris Thorne", "ownerAssessment": "At risk", "successMeasure": "Prototype passes field test", "target": "Q1 2027" },
  { "id": 32, "parentId": 3, "nodeType": "Objective", "title": "One product data backbone", "code": "O-32", "ownerName": "Dr. Aris Thorne", "ownerAssessment": "On track", "supportsId": 11, "successMeasure": "Product data in one system", "target": "100% of active products" }
 ],
 "links": [
  { "projectId": 2, "nodeId": 111, "isPrimary": true, "rationale": "Replaces the on-premise ERP." },
  { "projectId": 10, "nodeId": 111, "isPrimary": true, "rationale": "Consolidation runs on the new finance platform." },
  { "projectId": 4, "nodeId": 112, "isPrimary": true, "rationale": "Zero-trust baseline for all staff." },
  { "projectId": 1, "nodeId": 112, "isPrimary": true, "rationale": "Portfolio governance inside Microsoft 365." },
  { "projectId": 5, "nodeId": 12, "isPrimary": true, "rationale": "Fewer picking errors and faster picks." },
  { "projectId": 12, "nodeId": 12, "isPrimary": true, "rationale": "Fewer quality returns from suppliers." },
  { "projectId": 9, "nodeId": 13, "isPrimary": true, "rationale": "Removes manual invoice entry." },
  { "projectId": 10, "nodeId": 13, "isPrimary": false, "rationale": "Shorter group close." },
  { "projectId": 3, "nodeId": 21, "isPrimary": true, "rationale": "The ordering portal itself." },
  { "projectId": 11, "nodeId": 22, "isPrimary": true, "rationale": "Single customer record with consent." },
  { "projectId": 4, "nodeId": 22, "isPrimary": false, "rationale": "Protects customer data." },
  { "projectId": 14, "nodeId": 23, "isPrimary": true, "rationale": "Pilot for the AI service desk." },
  { "projectId": 7, "nodeId": 31, "isPrimary": true, "rationale": "Builds the prototype." },
  { "projectId": 8, "nodeId": 32, "isPrimary": true, "rationale": "Moves product data into the new PLM." }
 ]
};
