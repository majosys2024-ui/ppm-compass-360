/* PPM Compass demo data for app version 1.11. Made up. As of 18 January 2027; financial year July to June. Built by build/build.js. */
window.PPM_DEMO_DATA = {
 "today": "2027-01-18",
 "appName": "PPM Compass",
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
  "Feb 2027",
  "Mar 2027",
  "Apr 2027",
  "May 2027",
  "Jun 2027",
  "Jul 2027"
 ],
 "projects": [
  {
   "id": 1,
   "number": "PPM-101",
   "name": "PPM Compass - IT Portfolio Rollout",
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
   "achievements": "- All 14 IT projects run in the app, spreadsheets are retired\n- User acceptance testing closed with **no open findings**\n- 31 of 46 project leaders are trained",
   "nextSteps": "- Train the last 15 project leaders by 8 January\n- Finish the go/no-go pack for the company-wide rollout\n- Go-live on 5 February",
   "outputPct": 88,
   "engagement": 5,
   "riskExposure": 6300,
   "financials": {
    "opexBudget": 148800,
    "opexActual": 125000,
    "opexPlanYear": 119400,
    "opexActualYtd": 96300,
    "capexBudget": 91200,
    "capexActual": 76600,
    "capexPlanYear": 73200,
    "capexActualYtd": 59000
   },
   "lastFinanceUpdate": "2027-01-08",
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
     "id": "PPM-101-G1",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-06-23",
     "forecast": "2026-06-23",
     "actual": "2026-06-23",
     "status": "Completed",
     "show": false
    },
    {
     "id": "PPM-101-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-07-27",
     "forecast": "2026-07-27",
     "actual": "2026-07-27",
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
     "actual": "2026-12-01",
     "status": "Completed",
     "show": true
    },
    {
     "id": "PPM-101-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-01-02",
     "forecast": "2027-01-08",
     "actual": "2027-01-08",
     "status": "Completed",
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
     "description": "Key users at the pilot site were booked on the year-end close; training could have slipped into January.",
     "category": "Schedule",
     "likelihood": "High",
     "impact": "Medium",
     "rating": "High",
     "status": "Resolved",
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
     "description": "Only one SharePoint administrator can run Setup and apply permissions; availability is limited until March.",
     "category": "Resource",
     "likelihood": "High",
     "impact": "Low",
     "rating": "Medium",
     "status": "Open",
     "owner": "Nina Schulz",
     "raised": "2026-06-09",
     "mitigation": "Second admin shadows the next Setup run; runbook written.",
     "exposure": 9000,
     "target": "2027-01-29"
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
     "title": "Add the Operations portfolio to the rollout",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Sarah Jenkins"
    }
   ],
   "decisions": [
    {
     "date": "2026-05-22",
     "title": "Start with the IT portfolio",
     "decidedBy": "Steering Committee",
     "context": "Five portfolios want the app at the same time.",
     "options": "1) All five at once. 2) IT first, then one each quarter.",
     "rationale": "We learn with one portfolio, and nobody waits for support.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-06-23",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "David Vance",
     "context": "",
     "options": "",
     "rationale": "The business case is approved: 14 projects are tracked in 9 spreadsheets today.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-06-26",
     "title": "Keep all project data inside our Microsoft 365 tenant",
     "decidedBy": "Head of PMO",
     "context": "Two of the three products we compared store data elsewhere.",
     "options": "1) A cloud product. 2) An app on our own SharePoint.",
     "rationale": "No new contract for data protection, and the access rights stay as they are.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    },
    {
     "date": "2026-08-26",
     "title": "Gate review Execution approval: Go",
     "decidedBy": "David Vance",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed, and the app needs no extra permissions.",
     "linked": "",
     "status": "Recorded",
     "number": "D-004"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 237000,
     "submitted": null,
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 88,
     "engagement": 5
    },
    {
     "month": "2026-12",
     "eac": 237000,
     "submitted": "2026-12-18",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 82,
     "engagement": 5,
     "achievements": "- All 14 IT projects run in the app, spreadsheets are retired\n- User acceptance testing closed with **no open findings**\n- 31 of 46 project leaders are trained",
     "nextSteps": "- Train the last 15 project leaders by 8 January\n- Finish the go/no-go pack for the company-wide rollout\n- Go-live on 5 February",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "submitted": "2026-11-27",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 75,
     "engagement": 5,
     "achievements": "All 14 projects are imported. User acceptance testing is nearly finished.",
     "nextSteps": "Close the last findings and start the training.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "eac": 238000,
     "submitted": "2026-11-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 65,
     "engagement": 5,
     "achievements": "The system test is complete, and eleven projects are imported.",
     "nextSteps": "Start user acceptance testing.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 60,
     "engagement": 4,
     "achievements": "The first five projects run in the app.",
     "nextSteps": "Clean the data of the other nine.",
     "reason": "Budget Yellow: cleaning the old project data needs ten more days of outside help.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 5,
     "achievements": "The gate review was passed.",
     "nextSteps": "Import the first five projects.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 5,
     "achievements": "The design review is complete.",
     "nextSteps": "Prepare the import of the project list.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 5,
     "achievements": "The business case is approved.",
     "nextSteps": "Agree the phases and the project types.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 5,
     "achievements": "Kick-off held with the project leaders of IT.",
     "nextSteps": "Write the business case.",
     "reason": "",
     "phase": "Idea",
     "state": "Running"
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
   ],
   "yearEnd": 191000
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
    "overall": "Red",
    "timeline": "Yellow",
    "budget": "Red",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Budget Red: licence prices rose above the contingency; CR-02 is with the sponsor. Schedule Yellow: go-live is planned two weeks after the baseline and the plan has held since November.",
   "goal": "Move the on-premise ERP to the cloud and synchronise warehouse inventory in real time across three distribution centres.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Finance and procurement went through the December close in the test system without manual corrections. Integration backlog down from 41 to 12 open defects.",
   "nextSteps": "Start user acceptance testing on 21 January with the first two warehouses, get a decision on CR-02 and confirm the May cut-over plan with the vendor.",
   "outputPct": 63,
   "engagement": 3,
   "riskExposure": 316800,
   "financials": {
    "opexBudget": 1488000,
    "opexActual": 1056500,
    "opexPlanYear": 1099400,
    "opexActualYtd": 558800,
    "capexBudget": 912000,
    "capexActual": 647500,
    "capexPlanYear": 673800,
    "capexActualYtd": 342500
   },
   "lastFinanceUpdate": "2027-01-08",
   "milestones": [
    {
     "id": "ERP-201-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-02-09",
     "forecast": "2026-02-09",
     "actual": "2026-02-09",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ERP-201-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-02-11",
     "forecast": "2026-02-11",
     "actual": "2026-02-11",
     "status": "Completed",
     "show": false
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
     "id": "ERP-201-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-04-07",
     "forecast": "2026-04-07",
     "actual": "2026-04-07",
     "status": "Completed",
     "show": false
    },
    {
     "id": "ERP-201-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-06-01",
     "forecast": "2026-06-01",
     "actual": "2026-06-01",
     "status": "Completed",
     "show": false
    },
    {
     "id": "ERP-201-M04",
     "name": "Gate: Execution approval",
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
     "target": "2027-01-29"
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
     "exposure": 144000,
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
     "exposure": 144000,
     "target": "2027-02-12"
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
     "target": "2027-01-15"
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
     "title": "Extend scope to the site B warehouse",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Devon Clark"
    },
    {
     "number": "CR-02",
     "date": "2027-01-08",
     "title": "Raise the licence budget by 6 %",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "Devon Clark"
    }
   ],
   "decisions": [
    {
     "date": "2026-02-11",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "Michael Chang",
     "context": "",
     "options": "",
     "rationale": "Support for the present ERP ends in 2028.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-04-07",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Michael Chang",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-05-29",
     "title": "Go live one warehouse at a time",
     "decidedBy": "Michael Chang",
     "context": "A failed start would stop all deliveries.",
     "options": "1) All three in one weekend. 2) One each week.",
     "rationale": "A problem stays in one warehouse, and the team can correct it before the next.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    },
    {
     "date": "2026-07-27",
     "title": "Gate review Execution approval: Go with conditions",
     "decidedBy": "Michael Chang",
     "context": "",
     "options": "",
     "rationale": "Design and plan are complete. Condition: licence cost is reported every month.",
     "linked": "",
     "status": "Recorded",
     "number": "D-004"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 2700000,
     "submitted": "2027-01-14",
     "overall": "Red",
     "timeline": "Yellow",
     "budget": "Red",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 63,
     "engagement": 3,
     "achievements": "Finance and procurement went through the December close in the test system without manual corrections. Integration backlog down from 41 to 12 open defects.",
     "nextSteps": "Start user acceptance testing on 21 January with the first two warehouses, get a decision on CR-02 and confirm the May cut-over plan with the vendor.",
     "reason": "Budget Red: licence prices rose above the contingency; CR-02 is with the sponsor. Schedule Yellow: go-live is planned two weeks after the baseline and the plan has held since November.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-12",
     "eac": 2700000,
     "submitted": "2026-12-18",
     "overall": "Red",
     "timeline": "Yellow",
     "budget": "Red",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 57,
     "engagement": 3,
     "achievements": "23 defects are fixed. The December close is prepared in the test system.",
     "nextSteps": "Run the December close and prepare CR-02.",
     "reason": "Budget Red: a change request for the licence budget follows in January. Schedule Yellow: two weeks after the baseline.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "eac": 2760000,
     "submitted": "2026-12-03",
     "overall": "Red",
     "timeline": "Yellow",
     "budget": "Red",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 3,
     "achievements": "The system test is complete. Go-live moves by two weeks.",
     "nextSteps": "Prepare the December close in the test system.",
     "reason": "Budget Red: licence price above the contingency. Schedule Yellow: go-live is two weeks after the baseline.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Red",
     "timeline": "Yellow",
     "budget": "Red",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 3,
     "achievements": "Half of the system test is done, with 41 open defects.",
     "nextSteps": "Fix the defects with the vendor.",
     "reason": "Budget Red: no agreement on the licence price yet. Schedule and resources Yellow: fixing defects takes more people than planned.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Red",
     "timeline": "Yellow",
     "budget": "Red",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 3,
     "achievements": "The integration build is complete.",
     "nextSteps": "Start the system test.",
     "reason": "Budget Red: the new licence price is above the contingency. Schedule and resources Yellow: the test team is shared with another project.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 3,
     "achievements": "14 of 31 interfaces are built.",
     "nextSteps": "Finish the warehouse interfaces.",
     "reason": "Schedule Yellow: two interfaces wait for the vendor.",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The gate review was passed.",
     "nextSteps": "Build the first interfaces.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 3,
     "achievements": "The plan for all three warehouses is ready.",
     "nextSteps": "Prepare the gate review.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The design review is complete.",
     "nextSteps": "Plan the cut-over for each warehouse.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The business case is approved.",
     "nextSteps": "Finish the design with the three warehouses.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
   ],
   "yearEnd": 1897000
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
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Schedule Red: go-live is five weeks after the baseline. With ordering released first, the new date has been stable for four weeks.",
   "goal": "Give B2B customers self-service order tracking and invoice download, cutting inbound service calls by 30%.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Scope split approved in December. Ordering passed user acceptance testing with eight pilot customers; page load time is down from 6 to 2.5 seconds.",
   "nextSteps": "Train the customer service team on 26 January, fix the last three findings and go live with ordering on 17 February.",
   "outputPct": 76,
   "engagement": 3,
   "riskExposure": 20800,
   "financials": {
    "opexBudget": 533200,
    "opexActual": 474500,
    "opexPlanYear": 367100,
    "opexActualYtd": 305700,
    "capexBudget": 326800,
    "capexActual": 290900,
    "capexPlanYear": 225000,
    "capexActualYtd": 187400
   },
   "lastFinanceUpdate": "2027-01-08",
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
     "id": "CRM-202-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-04-07",
     "forecast": "2026-04-07",
     "actual": "2026-04-07",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CRM-202-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-05-11",
     "forecast": "2026-05-11",
     "actual": "2026-05-11",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CRM-202-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-05-13",
     "forecast": "2026-05-13",
     "actual": "2026-05-13",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CRM-202-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-06-15",
     "forecast": "2026-06-15",
     "actual": "2026-06-15",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CRM-202-M04",
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-07-20",
     "forecast": "2026-07-20",
     "actual": "2026-07-20",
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
     "forecast": "2026-12-14",
     "actual": "2026-12-14",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CRM-202-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2026-12-08",
     "forecast": "2027-01-26",
     "actual": null,
     "status": "Delayed",
     "show": true
    },
    {
     "id": "CRM-202-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-01-12",
     "forecast": "2027-02-17",
     "actual": null,
     "status": "Delayed",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-021",
     "sponsorAttention": false,
     "type": "Issue",
     "title": "Portal response time above target",
     "description": "Order tracking pages load in 4-6 seconds for large customers; target is 2 seconds.",
     "category": "Technical",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Resolved",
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
     "description": "The ERP team plans the order-status interface for February; a slip delays phase 2 of the portal.",
     "category": "Schedule",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Open",
     "owner": "Priya Kumar",
     "raised": "2026-04-19",
     "mitigation": "Fallback: nightly order export for the first month.",
     "exposure": 52000,
     "target": "2027-02-05",
     "sponsorAttention": true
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
     "status": "Closed",
     "owner": "Nina Schulz",
     "raised": "2026-05-14",
     "mitigation": "Successor named; handover plan with two-week overlap.",
     "exposure": 52000,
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
     "target": "2027-03-31"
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
     "status": "Resolved",
     "owner": "Nina Schulz",
     "raised": "2026-07-22",
     "mitigation": "Sales to recruit two more accounts; incentive for early feedback.",
     "exposure": 52000,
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
     "title": "Add invoice download to the portal",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Sarah Jenkins"
    },
    {
     "number": "CR-02",
     "date": "2026-08-01",
     "title": "Shift go-live by two weeks for peak season",
     "category": "Schedule",
     "impact": "No cost impact, +2 weeks",
     "status": "Approved",
     "requestedBy": "Sarah Jenkins"
    },
    {
     "number": "CR-03",
     "date": "2026-12-09",
     "title": "Split the scope: ordering first, tracking in phase 2",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Approved",
     "sendTo": "Portfolio owner",
     "requestedBy": "Sarah Jenkins"
    }
   ],
   "decisions": [
    {
     "date": "2026-04-07",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "Jessica Miller",
     "context": "",
     "options": "",
     "rationale": "One in three service calls asks where an order is.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-05-13",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Jessica Miller",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-07-20",
     "title": "Gate review Execution approval: Go with conditions",
     "decidedBy": "Jessica Miller",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed. Condition: customers test early.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    },
    {
     "date": "2026-12-09",
     "title": "Release ordering first, tracking in phase 2",
     "decidedBy": "Jessica Miller",
     "context": "Tracking waits for the ERP interface.",
     "options": "1) Wait for both. 2) Release ordering first.",
     "rationale": "Customers can order in February. Tracking follows when the interface is ready.",
     "linked": "CR-03",
     "status": "Recorded",
     "number": "D-004"
    },
    {
     "date": "2027-01-12",
     "title": "Choose eight more customers for phase 2",
     "decidedBy": "",
     "context": "The pilot group has only large customers.",
     "options": "1) Eight small customers. 2) A mix by region.",
     "rationale": "",
     "linked": "",
     "status": "Draft",
     "number": "D-005"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 894000,
     "submitted": "2027-01-15",
     "overall": "Red",
     "timeline": "Red",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 76,
     "engagement": 3,
     "achievements": "Scope split approved in December. Ordering passed user acceptance testing with eight pilot customers; page load time is down from 6 to 2.5 seconds.",
     "nextSteps": "Train the customer service team on 26 January, fix the last three findings and go live with ordering on 17 February.",
     "reason": "Schedule Red: go-live is five weeks after the baseline. With ordering released first, the new date has been stable for four weeks.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-12",
     "eac": 894000,
     "submitted": "2026-12-18",
     "overall": "Red",
     "timeline": "Red",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 67,
     "engagement": 3,
     "achievements": "Ordering passed the acceptance test. The sponsor approved the split into two releases (CR-03).",
     "nextSteps": "Correct the last findings and train the service team.",
     "reason": "Schedule Red: go-live is five weeks after the baseline. Ordering goes first, tracking follows.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "eac": 894000,
     "submitted": "2026-12-03",
     "overall": "Red",
     "timeline": "Red",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 55,
     "engagement": 3,
     "achievements": "Pages load in three seconds. Acceptance testing started three weeks late, because the test data was missing.",
     "nextSteps": "Finish testing and propose a smaller first release.",
     "reason": "Schedule Red: go-live is more than four weeks after the baseline.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 3,
     "achievements": "The system test is complete, but pages load in six seconds.",
     "nextSteps": "Make the pages faster.",
     "reason": "Yellow: the slow pages need two more developers and about three weeks.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 3,
     "achievements": "The integration build is complete.",
     "nextSteps": "Start the system test.",
     "reason": "Schedule Yellow: three weeks behind. Budget Yellow: the interface costs more than estimated.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 3,
     "achievements": "The order page works in the test system. Go-live moves by two weeks because of the peak season (CR-02, approved).",
     "nextSteps": "Build order tracking.",
     "reason": "Schedule Yellow: the ERP interface arrives later than planned.",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The gate review was passed.",
     "nextSteps": "Build the order page.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 3,
     "achievements": "The design review is complete.",
     "nextSteps": "Plan the build with the IT team.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The business case is approved.",
     "nextSteps": "Start the design.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "Kick-off held. Twelve customers were interviewed.",
     "nextSteps": "Write the business case.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
    }
   ],
   "team": [
    {
     "person": "Sarah Jenkins",
     "role": "Project Leader",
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
     "person": "Amara Diallo",
     "role": "Deputy",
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
     "role": "Business Analyst",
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
   ],
   "yearEnd": 622000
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
    "overall": "Yellow",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Resources Yellow: one security architect covers two sites until a partner engineer starts in February.",
   "goal": "Reach ISO 27001 certification readiness with a zero-trust baseline across Microsoft 365.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Device compliance policies live on 11 of 13 sites. Sign-in protection now covers all 2,400 staff accounts.",
   "nextSteps": "Finish the last two sites, train the service desk on 6 February and run the pre-audit in the second half of February.",
   "outputPct": 79,
   "engagement": 4,
   "riskExposure": 34800,
   "financials": {
    "opexBudget": 322400,
    "opexActual": 248200,
    "opexPlanYear": 245600,
    "opexActualYtd": 171500,
    "capexBudget": 197600,
    "capexActual": 152200,
    "capexPlanYear": 150500,
    "capexActualYtd": 105100
   },
   "lastFinanceUpdate": "2027-01-08",
   "milestones": [
    {
     "id": "CYB-203-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-04-27",
     "forecast": "2026-04-27",
     "actual": "2026-04-27",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CYB-203-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-05-04",
     "forecast": "2026-05-04",
     "actual": "2026-05-04",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CYB-203-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-06-08",
     "forecast": "2026-06-08",
     "actual": "2026-06-08",
     "status": "Completed",
     "show": true
    },
    {
     "id": "CYB-203-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-06-10",
     "forecast": "2026-06-10",
     "actual": "2026-06-10",
     "status": "Completed",
     "show": false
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
     "name": "Gate: Execution approval",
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
     "baseline": "2026-11-16",
     "forecast": "2026-11-16",
     "actual": "2026-11-16",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CYB-203-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2026-12-24",
     "forecast": "2026-12-22",
     "actual": "2026-12-22",
     "status": "Completed",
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
     "status": "Closed",
     "owner": "Nina Schulz",
     "raised": "2026-05-12",
     "mitigation": "FIDO keys for staff without phones; short how-to videos.",
     "exposure": 31000,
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
     "target": "2027-02-28"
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
     "target": "2027-03-31"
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
     "target": "2027-02-15"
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
     "exposure": 16000
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-05-14",
     "title": "Include the contractor accounts",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Rachel Wu"
    }
   ],
   "decisions": [
    {
     "date": "2026-05-04",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "David Vance",
     "context": "",
     "options": "",
     "rationale": "Two large customers ask for an ISO 27001 certificate.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-06-10",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "David Vance",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-07-10",
     "title": "Sign in with an app, not with text messages",
     "decidedBy": "David Vance",
     "context": "Text messages can be intercepted.",
     "options": "1) Text message. 2) App. 3) Hardware key for everyone.",
     "rationale": "Safer than a text message and cheaper than a key for 2,400 people.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    },
    {
     "date": "2026-08-26",
     "title": "Gate review Execution approval: Go",
     "decidedBy": "David Vance",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed, and the order of the 13 sites is agreed.",
     "linked": "",
     "status": "Recorded",
     "number": "D-004"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 512000,
     "submitted": "2027-01-12",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 79,
     "engagement": 4,
     "achievements": "Device compliance policies live on 11 of 13 sites. Sign-in protection now covers all 2,400 staff accounts.",
     "nextSteps": "Finish the last two sites, train the service desk on 6 February and run the pre-audit in the second half of February.",
     "reason": "Resources Yellow: one security architect covers two sites until a partner engineer starts in February.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-12",
     "eac": 512000,
     "submitted": "2026-12-18",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 73,
     "engagement": 4,
     "achievements": "Nine of 13 sites are done. Acceptance testing ends on 22 December.",
     "nextSteps": "Continue with two sites in January.",
     "reason": "Resources Yellow: one security architect covers two sites until February.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "eac": 515000,
     "submitted": "2026-12-03",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 65,
     "engagement": 4,
     "achievements": "The system test is complete, and eight sites are done.",
     "nextSteps": "Finish acceptance testing before Christmas.",
     "reason": "Resources Yellow: the partner engineer can start in February.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 60,
     "engagement": 4,
     "achievements": "The build is complete, and five sites are done.",
     "nextSteps": "Test the old applications.",
     "reason": "Resources Yellow: a partner engineer is requested.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 55,
     "engagement": 3,
     "achievements": "The first two sites work with the new rules.",
     "nextSteps": "Finish the technical build.",
     "reason": "Resources Yellow: one security architect for all sites.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 4,
     "achievements": "The gate review was passed.",
     "nextSteps": "Set up the rules for the first site.",
     "reason": "Resources Yellow: only one security architect is available.",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The design review is complete.",
     "nextSteps": "Agree the order of the sites.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 5,
     "achievements": "The business case is approved.",
     "nextSteps": "Design the sign-in rules.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 5,
     "achievements": "The business case is nearly ready. Contractor accounts are included (CR-01, approved).",
     "nextSteps": "Get the approval in June.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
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
     "engagement": 5,
     "achievements": "Kick-off held. The gaps to ISO 27001 are listed.",
     "nextSteps": "Write the business case.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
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
   ],
   "yearEnd": 388000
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
   "ragReason": "Schedule Yellow: scanners arrived two weeks late. Training and go-live dates are not affected.",
   "goal": "Deliver the Warehouse Barcode Scanning & Pick-and-Pack Automation programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "System test finished on 8 January after the peak season freeze. Picking errors in the test area fell from 2.1 % to 0.4 %.",
   "nextSteps": "Install the scanners at site B, nominate the UAT key users and start testing on 15 February.",
   "outputPct": 60,
   "engagement": 3,
   "riskExposure": 122200,
   "financials": {
    "opexBudget": 713000,
    "opexActual": 434900,
    "opexPlanYear": 664900,
    "opexActualYtd": 386800,
    "capexBudget": 437000,
    "capexActual": 266600,
    "capexPlanYear": 407500,
    "capexActualYtd": 237100
   },
   "lastFinanceUpdate": "2027-01-08",
   "milestones": [
    {
     "id": "OPS-301-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-06-29",
     "forecast": "2026-06-29",
     "actual": "2026-06-29",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-301-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-07-01",
     "forecast": "2026-07-01",
     "actual": "2026-07-01",
     "status": "Completed",
     "show": false
    },
    {
     "id": "OPS-301-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-08-03",
     "forecast": "2026-08-03",
     "actual": "2026-08-03",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-301-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-08-05",
     "forecast": "2026-08-05",
     "actual": "2026-08-05",
     "status": "Completed",
     "show": false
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
     "name": "Gate: Execution approval",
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
     "forecast": "2027-01-08",
     "actual": "2027-01-08",
     "status": "Completed",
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
     "status": "On Track",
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
     "target": "2027-01-29"
    },
    {
     "id": "R-043",
     "sponsorAttention": false,
     "type": "Risk",
     "title": "Hardware lead times for scanners",
     "description": "Lead time for scanners has increased to 14 weeks; the second site may start late.",
     "category": "Supply Chain",
     "likelihood": "Medium",
     "impact": "High",
     "rating": "High",
     "status": "Resolved",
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
     "exposure": 35000
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-07-16",
     "title": "Add the returns area to the scanning scope",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Devon Clark"
    },
    {
     "number": "CR-02",
     "date": "2027-01-11",
     "title": "Ten more handheld scanners for site C",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Portfolio owner",
     "requestedBy": "Devon Clark"
    }
   ],
   "decisions": [
    {
     "date": "2026-07-01",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "Picking errors cost about 210,000 a year.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-08-05",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-10-14",
     "title": "Gate review Execution approval: Go with conditions",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed. Condition: no tests in the peak season.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    },
    {
     "date": "2026-10-30",
     "title": "No tests during the peak season",
     "decidedBy": "Marcus Brody",
     "context": "The plan had tests in December.",
     "options": "1) Test at night. 2) Wait until January.",
     "rationale": "In December every hour in the warehouse counts.",
     "linked": "",
     "status": "Recorded",
     "number": "D-004"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 1150000,
     "submitted": "2027-01-14",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 60,
     "engagement": 3,
     "achievements": "System test finished on 8 January after the peak season freeze. Picking errors in the test area fell from 2.1 % to 0.4 %.",
     "nextSteps": "Install the scanners at site B, nominate the UAT key users and start testing on 15 February.",
     "reason": "Schedule Yellow: scanners arrived two weeks late. Training and go-live dates are not affected.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-12",
     "eac": 1150000,
     "submitted": "2026-12-18",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 53,
     "engagement": 3,
     "achievements": "No tests during the peak season, as planned.",
     "nextSteps": "Finish the system test in January.",
     "reason": "Schedule Yellow: scanners two weeks late. Resources Yellow: the warehouse team works on the peak season.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "eac": 1150000,
     "submitted": "2026-12-03",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 3,
     "achievements": "The integration build is complete.",
     "nextSteps": "Pause until the peak season is over.",
     "reason": "Schedule Yellow: the scanners arrived two weeks late.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 3,
     "achievements": "The gate review was passed.",
     "nextSteps": "Build the link to the warehouse system.",
     "reason": "Schedule Yellow: the scanners arrive two weeks late.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 3,
     "achievements": "The scanner is chosen and the design review is complete.",
     "nextSteps": "Order the scanners.",
     "reason": "Schedule Yellow: the supplier quotes 14 weeks for the scanners.",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 3,
     "achievements": "The business case is approved.",
     "nextSteps": "Test three types of scanners.",
     "reason": "Resources Yellow: the warehouse lead is on leave until mid-September.",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The business case is nearly ready. The returns area is included (CR-01, approved).",
     "nextSteps": "Get the approval in August.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 15,
     "engagement": 4,
     "achievements": "Kick-off held at site A.",
     "nextSteps": "Write the business case.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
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
   ],
   "yearEnd": 1072000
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
   "achievements": "All 62 vans have their telematics box. Dispatchers finished training a week early.",
   "nextSteps": "Go live on 27 January, starting with the northern region, then hand over to operations.",
   "outputPct": 93,
   "engagement": 5,
   "riskExposure": 11400,
   "financials": {
    "opexBudget": 396800,
    "opexActual": 341200,
    "opexPlanYear": 291600,
    "opexActualYtd": 247600,
    "capexBudget": 243200,
    "capexActual": 209200,
    "capexPlanYear": 178800,
    "capexActualYtd": 151800
   },
   "lastFinanceUpdate": "2027-01-08",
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
     "id": "LOG-302-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-05-12",
     "forecast": "2026-05-12",
     "actual": "2026-05-12",
     "status": "Completed",
     "show": false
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
     "id": "LOG-302-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-06-12",
     "forecast": "2026-06-12",
     "actual": "2026-06-12",
     "status": "Completed",
     "show": false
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
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-08-17",
     "forecast": "2026-08-17",
     "actual": "2026-08-17",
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
     "id": "LOG-302-G4",
     "name": "Gate: Launch approval",
     "type": "Gate",
     "baseline": "2026-11-23",
     "forecast": "2026-11-23",
     "actual": "2026-11-23",
     "status": "Completed",
     "show": false
    },
    {
     "id": "LOG-302-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2026-12-25",
     "forecast": "2026-12-18",
     "actual": "2026-12-18",
     "status": "Completed",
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
     "exposure": 38000,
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
     "exposure": 38000,
     "target": "2027-01-22"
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
     "exposure": 38000,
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
     "title": "Add the refrigerated vans",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Liam O'Connor"
    },
    {
     "number": "CR-02",
     "date": "2026-07-17",
     "title": "Driver app in two more languages",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Approved",
     "sendTo": "Sponsor",
     "requestedBy": "Liam O'Connor"
    },
    {
     "number": "CR-03",
     "date": "2026-09-06",
     "title": "Shift go-live by two weeks for peak season",
     "category": "Schedule",
     "impact": "No cost impact, +2 weeks",
     "status": "Approved",
     "requestedBy": "Liam O'Connor"
    }
   ],
   "decisions": [
    {
     "date": "2026-05-12",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "Fuel prices rose by 18 % in a year.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-06-12",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-07-24",
     "title": "Drivers can see their own data",
     "decidedBy": "Marcus Brody",
     "context": "The works council asked who can see the position of a van.",
     "options": "1) Only dispatchers. 2) Dispatchers and the driver.",
     "rationale": "Drivers trust the system when they see what it stores.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    },
    {
     "date": "2026-08-17",
     "title": "Gate review Execution approval: Go",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed, and the works council agrees.",
     "linked": "",
     "status": "Recorded",
     "number": "D-004"
    },
    {
     "date": "2026-11-23",
     "title": "Gate review Launch approval: Go",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "User acceptance testing was passed without an open finding.",
     "linked": "",
     "status": "Recorded",
     "number": "D-005"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 612000,
     "submitted": "2027-01-14",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 93,
     "engagement": 5,
     "achievements": "All 62 vans have their telematics box. Dispatchers finished training a week early.",
     "nextSteps": "Go live on 27 January, starting with the northern region, then hand over to operations.",
     "reason": "",
     "phase": "Launch",
     "state": "Running"
    },
    {
     "month": "2026-12",
     "eac": 612000,
     "submitted": "2026-12-18",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 85,
     "engagement": 5,
     "achievements": "The dispatchers are trained.",
     "nextSteps": "Fit the last vans and prepare the go-live.",
     "reason": "",
     "phase": "Launch",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "submitted": "2026-11-27",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 75,
     "engagement": 4,
     "achievements": "User acceptance testing was passed. 54 of 62 vans have a box.",
     "nextSteps": "Train the dispatchers.",
     "reason": "",
     "phase": "Launch",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "eac": 614000,
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 65,
     "engagement": 3,
     "achievements": "The system test is complete.",
     "nextSteps": "Start user acceptance testing.",
     "reason": "Schedule Yellow: fitting the vans runs one week behind.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 60,
     "engagement": 4,
     "achievements": "The build is complete, and 31 vans have a box.",
     "nextSteps": "Start the system test.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 4,
     "achievements": "The gate review was passed.",
     "nextSteps": "Fit the first 20 vans.",
     "reason": "Budget Yellow: the refrigerated vans need a different box.",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 4,
     "achievements": "The design review is complete.",
     "nextSteps": "Agree the use of the data with the works council.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 3,
     "achievements": "The business case is approved.",
     "nextSteps": "Design the routes with the dispatchers.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 4,
     "achievements": "Kick-off held. The refrigerated vans are included (CR-01, approved).",
     "nextSteps": "Write the business case.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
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
     "engagement": 4,
     "achievements": "The project is set up, and the team is named.",
     "nextSteps": "Hold the kick-off.",
     "reason": "",
     "phase": "Idea",
     "state": "Running"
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
   ],
   "yearEnd": 461000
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
   "ragReason": "Schedule and budget Yellow: a third prototype series was added to reach the battery target; it brought the largest gain so far.",
   "goal": "Deliver the Next-Gen Compact Sensor Hardware Prototyping programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Third prototype series passed the system test. Battery life reached 34 months against a target of 36.",
   "nextSteps": "Run the climate chamber tests in February and freeze the board layout before the tooling order.",
   "outputPct": 61,
   "engagement": 4,
   "riskExposure": 199600,
   "financials": {
    "opexBudget": 1116000,
    "opexActual": 781200,
    "opexPlanYear": 745600,
    "opexActualYtd": 384900,
    "capexBudget": 684000,
    "capexActual": 478800,
    "capexPlanYear": 457000,
    "capexActualYtd": 235900
   },
   "lastFinanceUpdate": "2027-01-08",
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
     "id": "ENG-501-G1",
     "name": "Gate: Feasibility approval",
     "type": "Gate",
     "baseline": "2026-01-19",
     "forecast": "2026-01-19",
     "actual": "2026-01-19",
     "status": "Completed",
     "show": false
    },
    {
     "id": "ENG-501-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-03-16",
     "forecast": "2026-03-16",
     "actual": "2026-03-16",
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
     "forecast": "2026-12-17",
     "actual": "2026-12-17",
     "status": "Completed",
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
     "status": "On Track",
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
     "status": "Resolved",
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
     "exposure": 108000,
     "target": "2027-03-31"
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
     "status": "Closed",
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
     "target": "2027-02-26"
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
     "title": "Add the outdoor housing variant",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Henrik Lindqvist"
    }
   ],
   "decisions": [
    {
     "date": "2026-01-19",
     "title": "Gate review Feasibility approval: Go",
     "decidedBy": "Dr. Aris Thorne",
     "context": "",
     "options": "",
     "rationale": "Three customers would buy a smaller sensor.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-07-22",
     "title": "Gate review Prototype approval: Go",
     "decidedBy": "Dr. Aris Thorne",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed, and the chip is available.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 1890000,
     "submitted": "2027-01-15",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 61,
     "engagement": 4,
     "achievements": "Third prototype series passed the system test. Battery life reached 34 months against a target of 36.",
     "nextSteps": "Run the climate chamber tests in February and freeze the board layout before the tooling order.",
     "reason": "Schedule and budget Yellow: a third prototype series was added to reach the battery target; it brought the largest gain so far.",
     "phase": "Prototype",
     "state": "Running"
    },
    {
     "month": "2026-12",
     "eac": 1890000,
     "submitted": "2026-12-18",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 56,
     "engagement": 4,
     "achievements": "The system test of the third series is complete.",
     "nextSteps": "Measure the battery life over the holidays.",
     "reason": "Yellow: the third series moved the end by two weeks.",
     "phase": "Prototype",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "eac": 1908000,
     "submitted": "2026-12-03",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 4,
     "achievements": "The third series is being built.",
     "nextSteps": "Run the system test in December.",
     "reason": "Yellow: the third series was added to reach the battery target.",
     "phase": "Prototype",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 3,
     "achievements": "The firmware now sleeps longer between two signals.",
     "nextSteps": "Decide on a third series.",
     "reason": "Yellow: a third series costs time and money.",
     "phase": "Prototype",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 4,
     "achievements": "The second series reaches 27 months.",
     "nextSteps": "Test the radio with the new firmware.",
     "reason": "Yellow: the battery target of 36 months needs more work.",
     "phase": "Prototype",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 4,
     "achievements": "The first series works, but the battery lasts only 21 months.",
     "nextSteps": "Change the firmware.",
     "reason": "Budget Yellow: a second series is needed.",
     "phase": "Prototype",
     "state": "Running"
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
     "engagement": 4,
     "achievements": "The gate review was passed.",
     "nextSteps": "Build the first prototype series.",
     "reason": "",
     "phase": "Prototype",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 4,
     "achievements": "The parts are ordered.",
     "nextSteps": "Prepare the gate review.",
     "reason": "",
     "phase": "Feasibility",
     "state": "Running"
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
     "engagement": 5,
     "achievements": "The design review is complete.",
     "nextSteps": "Order the parts for the first series.",
     "reason": "",
     "phase": "Feasibility",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The business case is approved.",
     "nextSteps": "Finish the circuit design.",
     "reason": "",
     "phase": "Feasibility",
     "state": "Running"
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
   ],
   "yearEnd": 1251000
  },
  {
   "id": 8,
   "number": "ENG-502",
   "name": "Product Lifecycle Data Platform (PLM) Upgrade",
   "type": "PRO",
   "portfolio": "Product Engineering",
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
   "achievements": "Execution gate passed on 18 December. The first 18,000 drawings moved with 99.6 % complete attributes.",
   "nextSteps": "Finish the integration build by 5 February and agree the engineering change freeze for March.",
   "outputPct": 46,
   "engagement": 5,
   "riskExposure": 44100,
   "financials": {
    "opexBudget": 589000,
    "opexActual": 259200,
    "opexPlanYear": 498300,
    "opexActualYtd": 259200,
    "capexBudget": 361000,
    "capexActual": 158800,
    "capexPlanYear": 305400,
    "capexActualYtd": 158800
   },
   "lastFinanceUpdate": "2027-01-08",
   "milestones": [
    {
     "id": "ENG-502-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-08-03",
     "forecast": "2026-08-03",
     "actual": "2026-08-03",
     "status": "Completed",
     "show": true
    },
    {
     "id": "ENG-502-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-08-05",
     "forecast": "2026-08-05",
     "actual": "2026-08-05",
     "status": "Completed",
     "show": false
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
     "id": "ENG-502-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-09-22",
     "forecast": "2026-09-22",
     "actual": "2026-09-22",
     "status": "Completed",
     "show": false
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
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-12-19",
     "forecast": "2026-12-18",
     "actual": "2026-12-18",
     "status": "Completed",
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
     "status": "On Track",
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
     "target": "2027-02-05"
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
     "exposure": 57000,
     "target": "2027-03-15"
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
     "status": "Closed",
     "owner": "Nina Schulz",
     "raised": "2026-09-04",
     "mitigation": "Supplier access through the portal instead of named users.",
     "exposure": 57000,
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
     "target": "2027-02-26"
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
     "exposure": 29000
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2026-08-13",
     "title": "Keep the old drawings read-only for five years",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Felix Braun"
    },
    {
     "number": "CR-02",
     "date": "2027-01-06",
     "title": "Connect two more CAD workplaces",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "Felix Braun"
    }
   ],
   "decisions": [
    {
     "date": "2026-08-05",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "Dr. Aris Thorne",
     "context": "",
     "options": "",
     "rationale": "The present system is no longer supported from 2028.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-09-22",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Dr. Aris Thorne",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-12-18",
     "title": "Gate review Execution approval: Go",
     "decidedBy": "Dr. Aris Thorne",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed, and a test load of 2,000 drawings worked.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 948000,
     "submitted": "2027-01-12",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 46,
     "engagement": 5,
     "achievements": "Execution gate passed on 18 December. The first 18,000 drawings moved with 99.6 % complete attributes.",
     "nextSteps": "Finish the integration build by 5 February and agree the engineering change freeze for March.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-12",
     "eac": 948000,
     "submitted": "2026-12-18",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 41,
     "engagement": 5,
     "achievements": "The test load worked.",
     "nextSteps": "Hold the gate review on 18 December.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "eac": 950000,
     "submitted": "2026-12-03",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 5,
     "achievements": "The design review is complete.",
     "nextSteps": "Load 2,000 drawings as a test.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 5,
     "achievements": "The new offer is within the budget.",
     "nextSteps": "Finish the design.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 4,
     "achievements": "The business case is approved.",
     "nextSteps": "Design the new data structure.",
     "reason": "Budget Yellow: the subscription costs more than in the first offer.",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 4,
     "achievements": "Kick-off held. Old drawings stay readable for five years (CR-01, approved).",
     "nextSteps": "Write the business case.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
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
     "engagement": 5,
     "achievements": "The team is named.",
     "nextSteps": "Hold the kick-off.",
     "reason": "",
     "phase": "Idea",
     "state": "Running"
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
   ],
   "yearEnd": 804000
  },
  {
   "id": 9,
   "number": "FIN-601",
   "name": "Automated Accounts Payable & Invoice OCR",
   "type": "PRO",
   "portfolio": "Finance & Corporate",
   "status": "Closed",
   "phase": "Closing",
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
   "end": "2027-01-08",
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
   "achievements": "Live since 15 December. 81 % of invoices are now read and posted without typing; the first month-end closed two days earlier.",
   "nextSteps": "Handed over to Finance Operations. The benefits are measured again in July.",
   "outputPct": 100,
   "engagement": 5,
   "riskExposure": 0,
   "financials": {
    "opexBudget": 235600,
    "opexActual": 226200,
    "opexPlanYear": 153700,
    "opexActualYtd": 149100,
    "capexBudget": 144400,
    "capexActual": 138600,
    "capexPlanYear": 94200,
    "capexActualYtd": 91400
   },
   "lastFinanceUpdate": "2027-01-08",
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
     "id": "FIN-601-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-04-10",
     "forecast": "2026-04-10",
     "actual": "2026-04-10",
     "status": "Completed",
     "show": false
    },
    {
     "id": "FIN-601-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2026-05-11",
     "forecast": "2026-05-11",
     "actual": "2026-05-11",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-05-13",
     "forecast": "2026-05-13",
     "actual": "2026-05-13",
     "status": "Completed",
     "show": false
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
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-07-13",
     "forecast": "2026-07-13",
     "actual": "2026-07-13",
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
     "forecast": "2026-10-19",
     "actual": "2026-10-19",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-G4",
     "name": "Gate: Launch approval",
     "type": "Gate",
     "baseline": "2026-10-26",
     "forecast": "2026-10-26",
     "actual": "2026-10-26",
     "status": "Completed",
     "show": false
    },
    {
     "id": "FIN-601-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2026-11-16",
     "forecast": "2026-11-16",
     "actual": "2026-11-16",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2026-12-17",
     "forecast": "2026-12-15",
     "actual": "2026-12-15",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-601-G5",
     "name": "Gate: Closing approval",
     "type": "Gate",
     "baseline": "2026-12-21",
     "forecast": "2026-12-21",
     "actual": "2026-12-21",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CLOSE",
     "name": "Project closed",
     "type": "Milestone",
     "baseline": "2027-01-08",
     "forecast": "2027-01-08",
     "actual": "2027-01-08",
     "status": "Completed",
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
     "status": "Closed",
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
     "status": "Closed",
     "owner": "Elena Garcia",
     "raised": "2026-04-26",
     "mitigation": "Supplier letter and free e-invoice portal.",
     "exposure": 23000,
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
     "status": "Closed",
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
     "title": "Include the invoices of the Lyon site",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Elena Garcia"
    },
    {
     "number": "CR-02",
     "date": "2026-06-19",
     "title": "Scan the 2024 paper archive",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Rejected",
     "sendTo": "Sponsor",
     "requestedBy": "Elena Garcia"
    },
    {
     "number": "CR-03",
     "date": "2026-08-08",
     "title": "Second approver above 50k",
     "category": "Schedule",
     "impact": "No cost impact, +2 weeks",
     "status": "Approved",
     "requestedBy": "Elena Garcia"
    }
   ],
   "decisions": [
    {
     "date": "2026-04-10",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "Elena Rostova",
     "context": "",
     "options": "",
     "rationale": "Eight people type 4,000 invoices a month.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-05-13",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Elena Rostova",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-07-13",
     "title": "Gate review Execution approval: Go",
     "decidedBy": "Elena Rostova",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed, and the auditor agrees.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    },
    {
     "date": "2026-10-26",
     "title": "Gate review Launch approval: Go",
     "decidedBy": "Elena Rostova",
     "context": "",
     "options": "",
     "rationale": "User acceptance testing was passed.",
     "linked": "",
     "status": "Recorded",
     "number": "D-004"
    },
    {
     "date": "2026-12-21",
     "title": "Gate review Closing approval: Go",
     "decidedBy": "Elena Rostova",
     "context": "",
     "options": "",
     "rationale": "The system is live, and Finance Operations runs it.",
     "linked": "",
     "status": "Recorded",
     "number": "D-005"
    },
    {
     "date": "2027-01-08",
     "title": "Gate review Closing: Go",
     "decidedBy": "Elena Rostova",
     "context": "",
     "options": "",
     "rationale": "All invoices run through the new system, and the budget was kept. The benefits are measured again in July.",
     "linked": "",
     "status": "Recorded",
     "number": "D-006"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-12",
     "submitted": "2027-01-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 100,
     "engagement": 5,
     "achievements": "Live since 15 December. 81 % of invoices are now read and posted without typing; the first month-end closed two days earlier.",
     "nextSteps": "Handed over to Finance Operations. The benefits are measured again in July.",
     "reason": "",
     "phase": "Closing",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "eac": 365000,
     "submitted": "2026-12-03",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 85,
     "engagement": 4,
     "achievements": "All users are trained.",
     "nextSteps": "Go live on 15 December.",
     "reason": "",
     "phase": "Launch",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 75,
     "engagement": 3,
     "achievements": "User acceptance testing was passed.",
     "nextSteps": "Train the finance team.",
     "reason": "Resources Yellow: the finance team prepares the budget at the same time.",
     "phase": "Launch",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 70,
     "engagement": 3,
     "achievements": "The system test is complete.",
     "nextSteps": "Collect sample invoices from all countries.",
     "reason": "Resources Yellow: the finance team prepares the budget at the same time.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Yellow",
     "outputPct": 60,
     "engagement": 4,
     "achievements": "The build is complete. A second approver is added for large invoices (CR-03, approved).",
     "nextSteps": "Start the system test.",
     "reason": "Scope Yellow: the second approver was not part of the first plan.",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 4,
     "achievements": "The gate review was passed.",
     "nextSteps": "Build the link to the finance system.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 4,
     "achievements": "The design review is complete.",
     "nextSteps": "Show the design to the auditor.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 4,
     "achievements": "The business case is approved.",
     "nextSteps": "Design the approval steps.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "Kick-off held. The invoices of the Lyon site are included (CR-01, approved).",
     "nextSteps": "Write the business case.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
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
   ],
   "closedOn": "2027-01-08",
   "yearEnd": 240000
  },
  {
   "id": 10,
   "number": "FIN-602",
   "name": "Group Consolidation & Close Acceleration",
   "type": "ORG",
   "portfolio": "Finance & Corporate",
   "status": "Running",
   "phase": "Execution",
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
    "overall": "Yellow",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Resources Yellow: the accounting team is busy with the annual close until mid-February; the plan already allows for it.",
   "goal": "Deliver the Group Consolidation & Close Acceleration programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Execution gate passed on 22 December. Intercompany matching runs automatically for 9 of 12 companies.",
   "nextSteps": "Add the last three companies and finish the integration build by 2 February.",
   "outputPct": 45,
   "engagement": 4,
   "riskExposure": 16500,
   "financials": {
    "opexBudget": 260400,
    "opexActual": 106800,
    "opexPlanYear": 237100,
    "opexActualYtd": 106800,
    "capexBudget": 159600,
    "capexActual": 65400,
    "capexPlanYear": 145300,
    "capexActualYtd": 65400
   },
   "lastFinanceUpdate": "2027-01-08",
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
     "baseline": "2026-10-05",
     "forecast": "2026-10-05",
     "actual": "2026-10-05",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FIN-602-G1",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-10-07",
     "forecast": "2026-10-07",
     "actual": "2026-10-07",
     "status": "Completed",
     "show": false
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
     "forecast": "2026-12-22",
     "actual": "2026-12-22",
     "status": "Completed",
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
     "status": "On Track",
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
     "status": "Resolved",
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
     "exposure": 25000,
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
     "title": "Add the two companies bought in 2026",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Sarah Jenkins"
    }
   ],
   "decisions": [
    {
     "date": "2026-10-07",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Elena Rostova",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "number": "D-002",
     "date": "2026-12-22",
     "title": "Gate review Execution approval: Go with conditions",
     "decidedBy": "Elena Rostova",
     "context": "",
     "options": "",
     "rationale": "Continue. Condition: the second key user for site B is named before go-live.",
     "linked": "",
     "status": "Recorded"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 414000,
     "submitted": "2027-01-14",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 45,
     "engagement": 4,
     "achievements": "Execution gate passed on 22 December. Intercompany matching runs automatically for 9 of 12 companies.",
     "nextSteps": "Add the last three companies and finish the integration build by 2 February.",
     "reason": "Resources Yellow: the accounting team is busy with the annual close until mid-February; the plan already allows for it.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-12",
     "eac": 414000,
     "submitted": "2026-12-18",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 41,
     "engagement": 4,
     "achievements": "The matching works for five companies.",
     "nextSteps": "Hold the gate review on 22 December.",
     "reason": "Resources Yellow: the accounting team prepares the annual close.",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "eac": 416000,
     "submitted": "2026-12-03",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 4,
     "achievements": "The design review is complete.",
     "nextSteps": "Test the matching with three companies.",
     "reason": "Resources Yellow: the annual close starts in December.",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 4,
     "achievements": "The business case is approved.",
     "nextSteps": "Finish the design.",
     "reason": "Resources Yellow: the accounting team prepares the budget.",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 25,
     "engagement": 4,
     "achievements": "The business case is nearly ready. Two new companies are included (CR-01, approved).",
     "nextSteps": "Design the matching rules.",
     "reason": "Budget Yellow: two more companies need licences. Resources Yellow: two of four accountants are available.",
     "phase": "Idea",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 15,
     "engagement": 4,
     "achievements": "Kick-off held with the twelve companies of the group.",
     "nextSteps": "Write the business case.",
     "reason": "Resources Yellow: two of four accountants are available.",
     "phase": "Idea",
     "state": "Running"
    }
   ],
   "team": [
    {
     "person": "Sarah Jenkins",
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
   ],
   "yearEnd": 379000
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
    "timeline": "Yellow",
    "budget": "Yellow",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Yellow: acceptance testing runs about two weeks longer because more customer records are checked by hand; duplicate profiles are down by 70 %.",
   "goal": "Deliver the Customer Data Platform & Consent Management programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "System test closed on 11 December. Consent records are complete for 91 % of active customers.",
   "nextSteps": "Finish the remaining consent imports, then complete user acceptance testing by the end of January.",
   "outputPct": 66,
   "engagement": 3,
   "riskExposure": 58900,
   "financials": {
    "opexBudget": 483600,
    "opexActual": 328800,
    "opexPlanYear": 452100,
    "opexActualYtd": 267600,
    "capexBudget": 296400,
    "capexActual": 201600,
    "capexPlanYear": 277100,
    "capexActualYtd": 164000
   },
   "lastFinanceUpdate": "2027-01-08",
   "milestones": [
    {
     "id": "DIG-701-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-06-08",
     "forecast": "2026-06-08",
     "actual": "2026-06-08",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-701-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-06-10",
     "forecast": "2026-06-10",
     "actual": "2026-06-10",
     "status": "Completed",
     "show": false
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
     "id": "DIG-701-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-07-17",
     "forecast": "2026-07-17",
     "actual": "2026-07-17",
     "status": "Completed",
     "show": false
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
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-09-28",
     "forecast": "2026-09-28",
     "actual": "2026-09-28",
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
     "forecast": "2026-12-11",
     "actual": "2026-12-11",
     "status": "Completed",
     "show": false
    },
    {
     "id": "DIG-701-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-01-15",
     "forecast": "2027-01-13",
     "actual": null,
     "status": "At Risk",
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
     "status": "On Track",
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
     "target": "2027-02-12",
     "sponsorAttention": true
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
     "status": "Resolved",
     "owner": "Nina Schulz",
     "raised": "2026-06-23",
     "mitigation": "A partner engineer joined in January.",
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
     "exposure": 47000,
     "target": "2027-02-26"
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
     "target": "2027-01-15"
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
     "title": "Include the consent records of the web shop",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Tom Becker"
    },
    {
     "number": "CR-02",
     "date": "2026-12-21",
     "title": "Weekly instead of monthly data refresh",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Portfolio owner",
     "requestedBy": "Tom Becker"
    }
   ],
   "decisions": [
    {
     "date": "2026-06-10",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "Jessica Miller",
     "context": "",
     "options": "",
     "rationale": "Customer data sits in six systems.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-07-17",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Jessica Miller",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-09-28",
     "title": "Gate review Execution approval: Go",
     "decidedBy": "Jessica Miller",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed, and data protection agrees in writing.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 828000,
     "submitted": null,
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 66,
     "engagement": 3
    },
    {
     "month": "2026-12",
     "eac": 828000,
     "submitted": "2026-12-18",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 59,
     "engagement": 3,
     "achievements": "System test closed on 11 December. Consent records are complete for 91 % of active customers.",
     "nextSteps": "Finish the remaining consent imports, then complete user acceptance testing by the end of January.",
     "reason": "Yellow: acceptance testing runs about two weeks longer because more customer records are checked by hand; duplicate profiles are down by 70 %.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-11",
     "submitted": "2026-11-27",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Yellow",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 3,
     "achievements": "The build is complete. Many customers exist twice.",
     "nextSteps": "Merge the duplicate profiles.",
     "reason": "Budget Yellow: merging duplicates costs more than planned. Resources Yellow: the second data engineer is new.",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "Four of six systems are loaded.",
     "nextSteps": "Finish the build.",
     "reason": "Resources Yellow: a second data engineer starts in November.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 3,
     "achievements": "The gate review was passed.",
     "nextSteps": "Load the first two systems.",
     "reason": "Resources Yellow: there is only one data engineer.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 3,
     "achievements": "The design review is complete.",
     "nextSteps": "Get the written answer of data protection.",
     "reason": "Schedule Yellow: the answer of data protection is two weeks late.",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The business case is approved.",
     "nextSteps": "Design one record for each customer.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 3,
     "achievements": "Kick-off held. The web shop is included (CR-01, approved).",
     "nextSteps": "Write the business case.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The team is named.",
     "nextSteps": "Hold the kick-off.",
     "reason": "",
     "phase": "Idea",
     "state": "Running"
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
   ],
   "yearEnd": 729000
  },
  {
   "id": 12,
   "number": "OPS-303",
   "name": "Supplier Quality Portal",
   "type": "PRO",
   "portfolio": "Operations & Supply Chain",
   "status": "On Hold",
   "phase": "Execution",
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
   "end": "2027-07-30",
   "erp": "PRO.2026.177",
   "rag": {
    "overall": "Yellow",
    "timeline": "Yellow",
    "budget": "Green",
    "resources": "Yellow",
    "scope": "Green"
   },
   "ragReason": "Schedule Yellow: the restart waits for quality engineers, who are free again in spring.",
   "goal": "Deliver the Supplier Quality Portal programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "On hold since November. The supplier list and the report template were cleaned up in the meantime.",
   "nextSteps": "Decide on the restart at the March steering meeting.",
   "outputPct": 40,
   "engagement": 3,
   "riskExposure": 21400,
   "financials": {
    "opexBudget": 186000,
    "opexActual": 74400,
    "opexPlanYear": 105600,
    "opexActualYtd": 74400,
    "capexBudget": 114000,
    "capexActual": 45600,
    "capexPlanYear": 64800,
    "capexActualYtd": 45600
   },
   "lastFinanceUpdate": "2027-01-08",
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
     "id": "OPS-303-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-07-30",
     "forecast": "2026-07-30",
     "actual": "2026-07-30",
     "status": "Completed",
     "show": false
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
     "id": "OPS-303-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-08-27",
     "forecast": "2026-08-27",
     "actual": "2026-08-27",
     "status": "Completed",
     "show": false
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
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-10-19",
     "forecast": "2026-10-19",
     "actual": "2026-10-19",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-303-M05",
     "name": "Integration build complete",
     "type": "Technical",
     "baseline": "2026-11-16",
     "forecast": "2026-11-16",
     "actual": "2026-11-16",
     "status": "Completed",
     "show": true
    },
    {
     "id": "OPS-303-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2026-12-12",
     "forecast": "2027-03-12",
     "actual": null,
     "status": "Not Started",
     "show": false
    },
    {
     "id": "OPS-303-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-01-09",
     "forecast": "2027-04-16",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "OPS-303-M08",
     "name": "End-user training",
     "type": "Training",
     "baseline": "2027-02-07",
     "forecast": "2027-05-22",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "OPS-303-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-03-03",
     "forecast": "2027-06-01",
     "actual": null,
     "status": "Not Started",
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
     "target": "2027-03-01"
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
     "target": "2027-04-15"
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
     "exposure": 18000,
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
     "status": "Closed",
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
     "exposure": 18000,
     "target": "2027-04-30"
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
     "target": "2027-03-15"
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
     "title": "Add the packaging suppliers",
     "category": "Scope",
     "impact": "+45k, +3 weeks",
     "status": "Approved",
     "requestedBy": "Liam O'Connor"
    },
    {
     "number": "CR-02",
     "date": "2026-11-17",
     "title": "Move the restart to the second quarter",
     "category": "Schedule",
     "impact": "No cost impact, +2 weeks",
     "status": "Approved",
     "requestedBy": "Liam O'Connor"
    },
    {
     "number": "CR-03",
     "date": "2026-12-14",
     "title": "Portal texts in French",
     "category": "Scope",
     "impact": "+18k, no schedule impact",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "Liam O'Connor"
    }
   ],
   "decisions": [
    {
     "date": "2026-07-30",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "Quality problems of suppliers cost about 130,000 a year.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-08-27",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "The business case is approved.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-10-19",
     "title": "Gate review Execution approval: Go with conditions",
     "decidedBy": "Marcus Brody",
     "context": "",
     "options": "",
     "rationale": "The design is reviewed. Condition: two quality engineers are free.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-12",
     "eac": 288000,
     "submitted": "2026-12-18",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 3,
     "achievements": "On hold since November. The supplier list and the report template were cleaned up in the meantime.",
     "nextSteps": "Decide on the restart at the March steering meeting.",
     "reason": "Schedule Yellow: the restart waits for quality engineers, who are free again in spring.",
     "phase": "Execution",
     "state": "On Hold"
    },
    {
     "month": "2026-11",
     "eac": 288000,
     "submitted": "2026-12-03",
     "overall": "Yellow",
     "timeline": "Yellow",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 40,
     "engagement": 3,
     "achievements": "The build is complete. The project goes on hold, and the restart moves to spring (CR-02, approved).",
     "nextSteps": "Clean up the supplier list.",
     "reason": "Yellow: no quality engineer is free before spring.",
     "phase": "Execution",
     "state": "On Hold"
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
     "engagement": 3,
     "achievements": "The gate review was passed.",
     "nextSteps": "Build the supplier pages.",
     "reason": "Yellow: one of two quality engineers was moved to another plant.",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 3,
     "achievements": "The design review is complete.",
     "nextSteps": "Prepare the gate review.",
     "reason": "Resources Yellow: the quality team has little time.",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Yellow",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 3,
     "achievements": "The business case is approved. Packaging suppliers are included (CR-01, approved).",
     "nextSteps": "Design the portal.",
     "reason": "Resources Yellow: the quality team has little time.",
     "phase": "Planning",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "Kick-off held.",
     "nextSteps": "Write the business case.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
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
   ],
   "yearEnd": 170000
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
   "end": "2026-10-30",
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
   "achievements": "The mezzanine is in use since 12 October and gives 1,800 more pallet places. The cost is 2 % below the budget.",
   "nextSteps": "Handed over to site operations.",
   "outputPct": 100,
   "engagement": 4,
   "riskExposure": 0,
   "financials": {
    "opexBudget": 837000,
    "opexActual": 820260,
    "opexPlanYear": 217000,
    "opexActualYtd": 210000,
    "capexBudget": 513000,
    "capexActual": 502740,
    "capexPlanYear": 133000,
    "capexActualYtd": 129000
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
     "baseline": "2026-01-05",
     "forecast": "2026-01-05",
     "actual": "2026-01-05",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FAC-401-G1",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-01-07",
     "forecast": "2026-01-07",
     "actual": "2026-01-07",
     "status": "Completed",
     "show": false
    },
    {
     "id": "FAC-401-M03",
     "name": "Design review",
     "type": "Review",
     "baseline": "2026-02-16",
     "forecast": "2026-02-16",
     "actual": "2026-02-16",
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
     "baseline": "2026-06-15",
     "forecast": "2026-06-15",
     "actual": "2026-06-15",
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
     "forecast": "2026-08-31",
     "actual": "2026-08-31",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FAC-401-M09",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2026-10-12",
     "forecast": "2026-10-12",
     "actual": "2026-10-12",
     "status": "Completed",
     "show": true
    },
    {
     "id": "FAC-401-G3",
     "name": "Gate: Closing approval",
     "type": "Gate",
     "baseline": "2026-10-19",
     "forecast": "2026-10-19",
     "actual": "2026-10-19",
     "status": "Completed",
     "show": false
    },
    {
     "id": "CLOSE",
     "name": "Project closed",
     "type": "Milestone",
     "baseline": "2026-10-30",
     "forecast": "2026-10-30",
     "actual": "2026-10-30",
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
     "exposure": 41000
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
     "requestedBy": "Sarah Jenkins"
    }
   ],
   "decisions": [
    {
     "date": "2026-01-07",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "Michael Chang",
     "context": "",
     "options": "",
     "rationale": "The business case is approved: the hall is full in two years.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-03-23",
     "title": "Gate review Execution approval: Go",
     "decidedBy": "Michael Chang",
     "context": "",
     "options": "",
     "rationale": "The building permit is here, and the floor carries the load.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "date": "2026-10-19",
     "title": "Gate review Closing approval: Go",
     "decidedBy": "Michael Chang",
     "context": "",
     "options": "",
     "rationale": "The mezzanine is in use since 12 October.",
     "linked": "",
     "status": "Recorded",
     "number": "D-003"
    },
    {
     "date": "2026-10-30",
     "title": "Gate review Closing: Go",
     "decidedBy": "Michael Chang",
     "context": "",
     "options": "",
     "rationale": "The space is in use, and the cost is 2 % below the budget. Site operations has taken over.",
     "linked": "",
     "status": "Recorded",
     "number": "D-004"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-10",
     "submitted": "2026-10-30",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 100,
     "engagement": 5,
     "achievements": "The mezzanine is in use since 12 October and gives 1,800 more pallet places. The cost is 2 % below the budget.",
     "nextSteps": "Handed over to site operations.",
     "reason": "",
     "phase": "Closing",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 80,
     "engagement": 5,
     "achievements": "The fire safety approval is here.",
     "nextSteps": "Move the first goods in October.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 70,
     "engagement": 4,
     "achievements": "The shelves are in, and 24 people are trained.",
     "nextSteps": "Get the fire safety approval.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 3,
     "achievements": "The lifts work. Site operations tested them.",
     "nextSteps": "Fit the shelves.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
    },
    {
     "month": "2026-06",
     "submitted": "2026-07-06",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 50,
     "engagement": 5,
     "achievements": "The floor plates are in and the load test was passed.",
     "nextSteps": "Install the lifts.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 5,
     "achievements": "The steel structure stands.",
     "nextSteps": "Fit the floor plates.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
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
     "engagement": 4,
     "achievements": "The steel is ordered.",
     "nextSteps": "Prepare the floor.",
     "reason": "",
     "phase": "Execution",
     "state": "Running"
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
   ],
   "closedOn": "2026-10-30"
  },
  {
   "id": 14,
   "number": "DIG-702",
   "name": "AI Service Desk Assistant Pilot",
   "type": "RES",
   "portfolio": "Customer & Digital",
   "status": "Running",
   "phase": "Feasibility",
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
   "start": "2027-01-04",
   "end": "2027-06-30",
   "erp": "RES.2026.191",
   "rag": {
    "overall": "Green",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Green",
    "scope": "Green"
   },
   "ragReason": null,
   "goal": "Deliver the AI Service Desk Assistant Pilot programme on time and within budget, with measurable adoption by the business.",
   "scope": "In scope: process design, configuration, data migration, testing, training and hypercare. Out of scope: changes to upstream legacy systems.",
   "success": "Go-live without critical defects; 90% of users trained; benefits tracked monthly in the portfolio review.",
   "achievements": "Kick-off held on 7 January. The 200 most frequent service desk tickets are sorted by topic.",
   "nextSteps": "Have the business case approved on 29 January and choose the pilot group.",
   "outputPct": 9,
   "engagement": 5,
   "riskExposure": 0,
   "financials": {
    "opexBudget": 161200,
    "opexActual": 4800,
    "opexPlanYear": 161200,
    "opexActualYtd": 4800,
    "capexBudget": 98800,
    "capexActual": 3000,
    "capexPlanYear": 98800,
    "capexActualYtd": 3000
   },
   "lastFinanceUpdate": "2027-01-08",
   "milestones": [
    {
     "id": "DIG-702-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-12-31",
     "forecast": "2027-01-07",
     "actual": "2027-01-07",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-702-G1",
     "name": "Gate: Feasibility approval",
     "type": "Gate",
     "baseline": "2027-01-08",
     "forecast": "2027-01-08",
     "actual": "2027-01-08",
     "status": "Completed",
     "show": false
    },
    {
     "id": "DIG-702-M02",
     "name": "Business case approval",
     "type": "Approval",
     "baseline": "2027-01-22",
     "forecast": "2027-01-29",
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
     "status": "On Track",
     "show": true
    },
    {
     "id": "DIG-702-M06",
     "name": "System test complete",
     "type": "Test",
     "baseline": "2027-04-16",
     "forecast": "2027-04-19",
     "actual": null,
     "status": "On Track",
     "show": false
    },
    {
     "id": "DIG-702-M07",
     "name": "User acceptance testing",
     "type": "UAT",
     "baseline": "2027-05-09",
     "forecast": "2027-05-12",
     "actual": null,
     "status": "On Track",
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
     "target": "2027-01-29"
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
     "target": "2027-02-19"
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
     "exposure": 8000
    }
   ],
   "changeRequests": [
    {
     "number": "CR-01",
     "date": "2027-01-13",
     "title": "Include the HR service desk",
     "category": "Scope",
     "impact": "+20k, no delay",
     "status": "Submitted",
     "sendTo": "Sponsor",
     "requestedBy": "Maya Kapoor"
    }
   ],
   "decisions": [
    {
     "date": "2027-01-08",
     "title": "Gate review Feasibility approval: Go",
     "decidedBy": "David Vance",
     "context": "",
     "options": "",
     "rationale": "The pilot is small, and the 200 most frequent tickets are known.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    }
   ],
   "statusHistory": [
    {
     "month": "2027-01",
     "eac": 260000,
     "submitted": "2027-01-14",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 9,
     "engagement": 5,
     "achievements": "Kick-off held on 7 January. The 200 most frequent service desk tickets are sorted by topic.",
     "nextSteps": "Have the business case approved on 29 January and choose the pilot group.",
     "reason": "",
     "phase": "Feasibility",
     "state": "Running"
    }
   ],
   "team": [
    {
     "person": "Maya Kapoor",
     "role": "Project Leader",
     "fte": [
      25,
      30,
      30,
      30,
      25,
      20
     ]
    },
    {
     "person": "Rafael Fernandes",
     "role": "Integration Specialist",
     "fte": [
      10,
      10,
      15,
      15,
      10,
      10
     ]
    },
    {
     "person": "Ingrid Eriksen",
     "role": "Business Analyst",
     "fte": [
      10,
      15,
      15,
      10,
      10,
      10
     ]
    },
    {
     "person": "James Okafor",
     "role": "QA Lead",
     "fte": [
      5,
      5,
      10,
      20,
      25,
      15
     ]
    }
   ],
   "yearEnd": 260000
  },
  {
   "id": 15,
   "number": "OPS-304",
   "name": "Dock Appointment Scheduling",
   "type": "PRO",
   "portfolio": "Operations & Supply Chain",
   "status": "Not Started",
   "phase": "Idea",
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
   "deputy": null,
   "start": "2027-02-01",
   "end": "2027-09-30",
   "erp": "PRO.2027.201",
   "rag": {
    "overall": "Unclear",
    "timeline": "Unclear",
    "budget": "Unclear",
    "resources": "Unclear",
    "scope": "Unclear"
   },
   "ragReason": null,
   "goal": "Carriers book their unloading slot online, so lorries no longer queue in front of the warehouse.",
   "scope": "Slot booking for the 14 docks of sites A and B, messages to carriers, a screen at the gate. Not included: yard management.",
   "success": "- Waiting time per lorry down from 55 to 20 minutes\n- 90 % of deliveries booked in advance",
   "achievements": "",
   "nextSteps": "Kick-off with the carriers' representatives in February.",
   "outputPct": null,
   "engagement": null,
   "riskExposure": 0,
   "financials": {
    "opexBudget": 60000,
    "opexActual": 0,
    "opexPlanYear": 25000,
    "opexActualYtd": 0,
    "capexBudget": 90000,
    "capexActual": 0,
    "capexPlanYear": 40000,
    "capexActualYtd": 0
   },
   "lastFinanceUpdate": null,
   "milestones": [
    {
     "id": "OPS-304-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2027-02-04",
     "forecast": "2027-02-04",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "OPS-304-M02",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2027-03-12",
     "forecast": "2027-03-12",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "OPS-304-M03",
     "name": "Supplier chosen",
     "type": "Approval",
     "baseline": "2027-04-30",
     "forecast": "2027-04-30",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "OPS-304-M04",
     "name": "Pilot at site A",
     "type": "Test",
     "baseline": "2027-07-05",
     "forecast": "2027-07-05",
     "actual": null,
     "status": "Not Started",
     "show": true
    },
    {
     "id": "OPS-304-M05",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-09-15",
     "forecast": "2027-09-15",
     "actual": null,
     "status": "Not Started",
     "show": true
    }
   ],
   "risks": [],
   "changeRequests": [],
   "decisions": [],
   "statusHistory": [],
   "team": [
    {
     "person": "Liam O'Connor",
     "role": "Project Leader",
     "fte": [
      0,
      20,
      20,
      20,
      20,
      20
     ]
    }
   ],
   "requestNo": "REQ-001"
  },
  {
   "id": 16,
   "number": "DIG-703",
   "name": "Voice Ordering Pilot",
   "type": "PRO",
   "portfolio": "Customer & Digital",
   "status": "Stopped",
   "phase": "Planning",
   "phases": [
    "Idea",
    "Concept",
    "Planning",
    "Execution",
    "Launch",
    "Closing"
   ],
   "priority": "Low",
   "lead": "Maya Kapoor",
   "sponsor": "David Vance",
   "sponsorTitle": "VP Technology & Risk",
   "deputy": null,
   "start": "2026-08-03",
   "end": "2027-04-30",
   "erp": "PRO.2026.188",
   "rag": {
    "overall": "Yellow",
    "timeline": "Green",
    "budget": "Green",
    "resources": "Green",
    "scope": "Yellow"
   },
   "ragReason": "Scope Yellow: only 2 of 20 pilot customers used voice orders more than once.",
   "goal": "Let customers place repeat orders by voice.",
   "scope": "A pilot with 20 customers in one country. Not included: new customers and returns.",
   "success": "At least 30 % of the pilot customers order by voice twice a month.",
   "achievements": "Stopped at the gate review: only 2 of 20 pilot customers used voice orders more than once.",
   "nextSteps": "Nothing open. The order history feature continues in the customer portal project.",
   "outputPct": 35,
   "engagement": 3,
   "riskExposure": 0,
   "financials": {
    "opexBudget": 90000,
    "opexActual": 41000,
    "opexPlanYear": 90000,
    "opexActualYtd": 41000,
    "capexBudget": 0,
    "capexActual": 0,
    "capexPlanYear": 0,
    "capexActualYtd": 0
   },
   "lastFinanceUpdate": "2027-01-08",
   "milestones": [
    {
     "id": "DIG-703-M01",
     "name": "Project kickoff",
     "type": "Kickoff",
     "baseline": "2026-08-10",
     "forecast": "2026-08-10",
     "actual": "2026-08-10",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-703-G1",
     "name": "Gate: Concept approval",
     "type": "Gate",
     "baseline": "2026-08-14",
     "forecast": "2026-08-14",
     "actual": "2026-08-14",
     "status": "Completed",
     "show": false
    },
    {
     "id": "DIG-703-M02",
     "name": "Mock-up with 5 customers",
     "type": "Technical",
     "baseline": "2026-09-28",
     "forecast": "2026-09-28",
     "actual": "2026-09-28",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-703-G2",
     "name": "Gate: Planning approval",
     "type": "Gate",
     "baseline": "2026-10-02",
     "forecast": "2026-10-02",
     "actual": "2026-10-02",
     "status": "Completed",
     "show": false
    },
    {
     "id": "DIG-703-M03",
     "name": "Pilot started",
     "type": "Launch",
     "baseline": "2026-10-26",
     "forecast": "2026-10-26",
     "actual": "2026-10-26",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-703-M04",
     "name": "Gate: Execution approval",
     "type": "Gate",
     "baseline": "2026-12-09",
     "forecast": "2026-12-09",
     "actual": null,
     "status": "Cancelled",
     "show": true
    },
    {
     "id": "DIG-703-M05",
     "name": "Project stopped",
     "type": "Milestone",
     "baseline": "2026-12-10",
     "forecast": "2026-12-10",
     "actual": "2026-12-10",
     "status": "Completed",
     "show": true
    },
    {
     "id": "DIG-703-M06",
     "name": "Go-live",
     "type": "Go-Live",
     "baseline": "2027-04-12",
     "forecast": "2027-04-12",
     "actual": null,
     "status": "Cancelled",
     "show": true
    }
   ],
   "risks": [
    {
     "id": "R-161",
     "type": "Risk",
     "title": "Low use by customers",
     "description": "Customers may prefer the web shop for repeat orders.",
     "category": "Market",
     "likelihood": "Medium",
     "impact": "Medium",
     "rating": "Medium",
     "status": "Closed",
     "owner": "Maya Kapoor",
     "raised": "2026-08-20",
     "mitigation": "Measure use after six weeks and decide at the gate.",
     "exposure": null,
     "target": "2026-12-09"
    }
   ],
   "changeRequests": [],
   "decisions": [
    {
     "date": "2026-08-14",
     "title": "Gate review Concept approval: Go",
     "decidedBy": "David Vance",
     "context": "",
     "options": "",
     "rationale": "Customers ask for a faster way to repeat an order.",
     "linked": "",
     "status": "Recorded",
     "number": "D-001"
    },
    {
     "date": "2026-10-02",
     "title": "Gate review Planning approval: Go",
     "decidedBy": "David Vance",
     "context": "",
     "options": "",
     "rationale": "All five customers understood the mock-up. A small pilot is part of the planning.",
     "linked": "",
     "status": "Recorded",
     "number": "D-002"
    },
    {
     "number": "D-003",
     "date": "2026-12-10",
     "title": "Gate review Execution approval: Stop",
     "decidedBy": "David Vance",
     "context": "",
     "options": "",
     "rationale": "Only 2 of 20 pilot customers ordered by voice more than once.",
     "linked": "",
     "status": "Recorded"
    }
   ],
   "statusHistory": [
    {
     "month": "2026-11",
     "eac": 90000,
     "submitted": "2026-12-10",
     "overall": "Yellow",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Yellow",
     "outputPct": 35,
     "engagement": 3,
     "achievements": "Stopped at the gate review: only 2 of 20 pilot customers used voice orders more than once.",
     "nextSteps": "Nothing open. The order history feature continues in the customer portal project.",
     "reason": "Scope Yellow: only 2 of 20 pilot customers used voice orders more than once.",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-10",
     "submitted": "2026-11-04",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 35,
     "engagement": 3,
     "eac": 90000,
     "achievements": "The pilot started on 26 October.",
     "nextSteps": "Count the orders each week.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-09",
     "submitted": "2026-10-05",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 30,
     "engagement": 3,
     "eac": 90000,
     "achievements": "Five customers tried the mock-up.",
     "nextSteps": "Choose 20 customers for a pilot.",
     "reason": "",
     "phase": "Planning",
     "state": "Running"
    },
    {
     "month": "2026-08",
     "submitted": "2026-09-07",
     "overall": "Green",
     "timeline": "Green",
     "budget": "Green",
     "resources": "Green",
     "scope": "Green",
     "outputPct": 20,
     "engagement": 3,
     "eac": 90000,
     "achievements": "Kick-off held.",
     "nextSteps": "Build a mock-up.",
     "reason": "",
     "phase": "Concept",
     "state": "Running"
    }
   ],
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
   ],
   "yearEnd": 41000,
   "lessonsLearned": "Ask customers with a simple mock-up first; it would have shown the low interest two months earlier.",
   "closedOn": "2026-12-10"
  }
 ],
 "strategy": {
  "mode": "primary",
  "nodes": [
   {
    "id": 1,
    "nodeType": "Strategy",
    "strategyType": "Corporate",
    "title": "Operational Excellence 2026–2028",
    "code": "S-OPS",
    "ownerName": "Michael Chang",
    "deputyName": "Sarah Jenkins",
    "periodStart": "2026-03-01",
    "periodEnd": "2029-02-28",
    "description": "Run the business on modern, secure systems and cut the cost of every order we ship."
   },
   {
    "id": 11,
    "parentId": 1,
    "nodeType": "Objective",
    "title": "Modernise core business systems",
    "code": "O-11",
    "ownerName": "David Vance",
    "deputyName": "Rachel Wu",
    "ownerAssessment": "At risk",
    "successMeasure": "Legacy systems retired",
    "target": "4 of 6 by end of 2027",
    "description": "Replace end-of-life ERP, finance and collaboration systems with cloud services."
   },
   {
    "id": 111,
    "parentId": 11,
    "nodeType": "Initiative",
    "title": "Cloud ERP & finance platform",
    "ownerName": "Elena Rostova",
    "ownerAssessment": "On track",
    "successMeasure": "Sites live on cloud ERP",
    "target": "All 3 warehouses by Q2 2027"
   },
   {
    "id": 112,
    "parentId": 11,
    "nodeType": "Initiative",
    "title": "Secure digital workplace",
    "ownerName": "David Vance",
    "ownerAssessment": "On track",
    "successMeasure": "Zero-trust controls in place",
    "target": "100% of staff by Q1 2027"
   },
   {
    "id": 12,
    "parentId": 1,
    "nodeType": "Objective",
    "title": "Faster, lower-cost fulfilment",
    "code": "O-12",
    "ownerName": "Marcus Brody",
    "ownerAssessment": "On track",
    "successMeasure": "Cost per order line",
    "target": "-12% vs 2025"
   },
   {
    "id": 13,
    "parentId": 1,
    "nodeType": "Objective",
    "title": "Month-end close in 5 days",
    "code": "O-13",
    "ownerName": "Elena Rostova",
    "ownerAssessment": "On track",
    "successMeasure": "Working days to close",
    "target": "5 days by Q4 2027"
   },
   {
    "id": 14,
    "parentId": 1,
    "nodeType": "Objective",
    "title": "Cut site energy use by 15%",
    "code": "O-14",
    "ownerName": "Michael Chang",
    "successMeasure": "kWh per m²",
    "target": "-15% vs 2025"
   },
   {
    "id": 2,
    "nodeType": "Strategy",
    "strategyType": "Corporate",
    "title": "Customer-Centric Growth 2026–2028",
    "code": "S-CUS",
    "ownerName": "Jessica Miller",
    "deputyName": "Tom Becker",
    "periodStart": "2026-03-01",
    "periodEnd": "2029-02-28",
    "description": "Make it easy for B2B customers to order, track and get help without calling us."
   },
   {
    "id": 21,
    "parentId": 2,
    "nodeType": "Objective",
    "title": "B2B self-service ordering",
    "code": "O-21",
    "ownerName": "Jessica Miller",
    "ownerAssessment": "At risk",
    "successMeasure": "Orders placed online",
    "target": "60% by end of 2027"
   },
   {
    "id": 22,
    "parentId": 2,
    "nodeType": "Objective",
    "title": "Trusted customer data",
    "code": "O-22",
    "ownerName": "Jessica Miller",
    "deputyName": "Tom Becker",
    "ownerAssessment": "At risk",
    "successMeasure": "Customer records with valid consent",
    "target": "95%"
   },
   {
    "id": 23,
    "parentId": 2,
    "nodeType": "Objective",
    "title": "AI-assisted customer service",
    "code": "O-23",
    "ownerName": "David Vance",
    "successMeasure": "Tickets solved without an agent",
    "target": "30%",
    "ownerAssessment": "On track"
   },
   {
    "id": 3,
    "nodeType": "Strategy",
    "strategyType": "Functional",
    "portfolio": "Product Engineering",
    "title": "Product Engineering Roadmap 2026–2027",
    "code": "S-ENG",
    "ownerName": "Dr. Aris Thorne",
    "periodStart": "2026-03-01",
    "periodEnd": "2028-02-29"
   },
   {
    "id": 31,
    "parentId": 3,
    "nodeType": "Objective",
    "title": "Next-generation sensor platform",
    "code": "O-31",
    "ownerName": "Dr. Aris Thorne",
    "ownerAssessment": "At risk",
    "successMeasure": "Prototype passes field test",
    "target": "Q1 2027"
   },
   {
    "id": 32,
    "parentId": 3,
    "nodeType": "Objective",
    "title": "One product data backbone",
    "code": "O-32",
    "ownerName": "Dr. Aris Thorne",
    "ownerAssessment": "On track",
    "supportsId": 11,
    "successMeasure": "Product data in one system",
    "target": "100% of active products"
   }
  ],
  "links": [
   {
    "projectId": 2,
    "nodeId": 111,
    "isPrimary": true,
    "rationale": "Replaces the on-premise ERP."
   },
   {
    "projectId": 10,
    "nodeId": 111,
    "isPrimary": true,
    "rationale": "Consolidation runs on the new finance platform."
   },
   {
    "projectId": 4,
    "nodeId": 112,
    "isPrimary": true,
    "rationale": "Zero-trust baseline for all staff."
   },
   {
    "projectId": 1,
    "nodeId": 112,
    "isPrimary": true,
    "rationale": "Portfolio governance inside Microsoft 365."
   },
   {
    "projectId": 5,
    "nodeId": 12,
    "isPrimary": true,
    "rationale": "Fewer picking errors and faster picks."
   },
   {
    "projectId": 12,
    "nodeId": 12,
    "isPrimary": true,
    "rationale": "Fewer quality returns from suppliers."
   },
   {
    "projectId": 9,
    "nodeId": 13,
    "isPrimary": true,
    "rationale": "Removes manual invoice entry."
   },
   {
    "projectId": 10,
    "nodeId": 13,
    "isPrimary": false,
    "rationale": "Shorter group close."
   },
   {
    "projectId": 3,
    "nodeId": 21,
    "isPrimary": true,
    "rationale": "The ordering portal itself."
   },
   {
    "projectId": 11,
    "nodeId": 22,
    "isPrimary": true,
    "rationale": "Single customer record with consent."
   },
   {
    "projectId": 4,
    "nodeId": 22,
    "isPrimary": false,
    "rationale": "Protects customer data."
   },
   {
    "projectId": 14,
    "nodeId": 23,
    "isPrimary": true,
    "rationale": "Pilot for the AI service desk."
   },
   {
    "projectId": 7,
    "nodeId": 31,
    "isPrimary": true,
    "rationale": "Builds the prototype."
   },
   {
    "projectId": 8,
    "nodeId": 32,
    "isPrimary": true,
    "rationale": "Moves product data into the new PLM."
   },
   {
    "projectId": 6,
    "nodeId": 12,
    "isPrimary": true,
    "rationale": "Shorter routes and fewer empty kilometres."
   },
   {
    "projectId": 15,
    "nodeId": 12,
    "isPrimary": true,
    "rationale": "Less waiting time at the docks."
   }
  ],
  "comments": [
   {
    "nodeId": 21,
    "assessment": "At risk",
    "prev": "Off track",
    "comment": "Ordering goes live on 17 February with eight pilot customers; tracking follows as phase 2.",
    "date": "2027-01-14",
    "by": "Jessica Miller"
   },
   {
    "nodeId": 11,
    "assessment": "At risk",
    "prev": "At risk",
    "comment": "The ERP defect backlog is down from 41 to 12. Acceptance testing starts this week.",
    "date": "2027-01-12",
    "by": "David Vance"
   },
   {
    "nodeId": 31,
    "assessment": "At risk",
    "prev": "At risk",
    "comment": "The third prototype series passed the system test. The field test moves to the second quarter.",
    "date": "2027-01-08",
    "by": "Dr. Aris Thorne"
   },
   {
    "nodeId": 13,
    "assessment": "On track",
    "prev": "On track",
    "comment": "The December close took six working days instead of eight.",
    "date": "2027-01-11",
    "by": "Elena Rostova"
   }
  ]
 },
 "fyStart": 7,
 "finMonth": "2026-12",
 "lessons": [
  {
   "id": 1,
   "project": "LOG-302",
   "type": "keep",
   "topic": 9,
   "text": "Dispatchers trained the drivers themselves. Questions were answered in minutes and adoption was at 96 % after the first week.",
   "status": "new",
   "context": "Launch · Milestones · Milestone M08 – End-user training",
   "by": "Liam O'Connor",
   "date": "2027-01-15"
  },
  {
   "id": 2,
   "project": "ENG-502",
   "type": "change",
   "topic": 7,
   "text": "Check a sample of 200 drawings before each data load, not after it. Two loads had to be repeated.",
   "status": "new",
   "context": "Execution · Overview",
   "by": "Lucia Moreno",
   "date": "2027-01-14"
  },
  {
   "id": 3,
   "project": "FIN-602",
   "type": "change",
   "topic": 1,
   "text": "Plan nothing for the accounting team between 15 December and 15 February. The annual close always wins.",
   "status": "new",
   "context": "Execution · Status report",
   "by": "Yusuf Malik",
   "date": "2027-01-13"
  },
  {
   "id": 4,
   "project": "PPM-101",
   "type": "tip",
   "topic": 9,
   "text": "Move one portfolio at a time and retire its spreadsheet on the same day. Two sources side by side confuse everyone.",
   "status": "accepted",
   "context": "Execution · Overview",
   "by": "Sarah Jenkins",
   "date": "2027-01-11",
   "suggested": true
  },
  {
   "id": 5,
   "project": "FIN-601",
   "type": "keep",
   "topic": 3,
   "text": "The supplier worked on site for the first two weeks after go-live. 40 questions were solved on the spot.",
   "status": "done",
   "context": "Closing · Overview",
   "by": "Elena Garcia",
   "date": "2027-01-07",
   "shared": true
  },
  {
   "id": 6,
   "project": "FIN-601",
   "type": "change",
   "topic": 7,
   "text": "Collect sample invoices from all countries before the pilot. Swiss payment slips needed an extra week.",
   "status": "accepted",
   "context": "Launch · Risks & issues · Risk #3 – OCR accuracy on handwritten notes",
   "by": "Nina Schulz",
   "date": "2026-12-16",
   "shared": true
  },
  {
   "id": 7,
   "project": "CRM-202",
   "type": "change",
   "topic": 7,
   "text": "Agree the test data with IT before the build starts. Acceptance testing waited three weeks for it.",
   "status": "action",
   "context": "Execution · Milestones · Milestone M07 – User acceptance testing",
   "by": "Priya Kumar",
   "date": "2026-12-15"
  },
  {
   "id": 8,
   "project": "CYB-203",
   "type": "keep",
   "topic": 4,
   "text": "Short videos of 90 seconds worked better than the long guide: help requests per site halved.",
   "status": "accepted",
   "context": "Execution · Overview",
   "by": "Chloe Laurent",
   "date": "2026-12-22",
   "shared": true
  },
  {
   "id": 9,
   "project": "OPS-301",
   "type": "tip",
   "topic": 3,
   "text": "Order scanners and label printers together and test one of each first. The label format did not match.",
   "status": "accepted",
   "context": "Execution · Risks & issues · Issue #1 – Label printers incompatible",
   "by": "Devon Clark",
   "date": "2026-12-04",
   "suggested": true
  },
  {
   "id": 10,
   "project": "ERP-201",
   "type": "change",
   "topic": 2,
   "text": "Fix licence prices in the contract for the full rollout, not only for the first year.",
   "status": "accepted",
   "context": "Execution · Financials",
   "by": "Devon Clark",
   "date": "2026-12-09"
  },
  {
   "id": 11,
   "project": "DIG-701",
   "type": "change",
   "topic": 8,
   "text": "Ask data protection for a decision in writing. A spoken yes in the meeting was understood in two ways.",
   "status": "na",
   "context": "Execution · Decisions",
   "by": "Tom Becker",
   "date": "2026-11-26",
   "reason": "Already a rule in the decision log since December."
  }
 ],
 "actions": [
  {
   "id": 1,
   "project": "PPM-101",
   "text": "Send the go/no-go pack to the steering group",
   "owner": "Sarah Jenkins",
   "due": "2027-01-22",
   "status": "progress",
   "by": "Sarah Jenkins",
   "on": "2027-01-11"
  },
  {
   "id": 2,
   "project": "CRM-202",
   "text": "Agree a permanent test data set with IT",
   "owner": "Priya Kumar",
   "due": "2027-01-15",
   "status": "open",
   "by": "Amara Diallo",
   "on": "2026-12-16",
   "fromLesson": true
  },
  {
   "id": 3,
   "project": "FIN-601",
   "text": "Remove the old scanning software from the finance PCs",
   "owner": "Nina Schulz",
   "due": "2027-02-26",
   "status": "done",
   "by": "Elena Garcia",
   "on": "2027-01-05"
  },
  {
   "id": 4,
   "project": "ERP-201",
   "text": "Get the vendor's written offer for the extra licences",
   "owner": "Devon Clark",
   "due": "2027-01-20",
   "status": "open",
   "by": "Devon Clark",
   "on": "2027-01-08"
  },
  {
   "id": 5,
   "project": "CYB-203",
   "text": "Invite the service desk to the training on 6 February",
   "owner": "Rachel Wu",
   "due": "2027-01-21",
   "status": "open",
   "by": "Rachel Wu",
   "on": "2027-01-12"
  },
  {
   "id": 6,
   "project": "OPS-301",
   "text": "Name four key users per site for acceptance testing",
   "owner": "Devon Clark",
   "due": "2027-01-29",
   "status": "open",
   "by": "Devon Clark",
   "on": "2027-01-11"
  },
  {
   "id": 7,
   "project": "LOG-302",
   "text": "Tell customers about the new delivery time messages",
   "owner": "Marcus Brody",
   "due": "2027-01-22",
   "status": "open",
   "by": "Liam O'Connor",
   "on": "2027-01-13"
  },
  {
   "id": 8,
   "project": "FIN-602",
   "text": "Book meeting rooms for the February workshops",
   "owner": "Sarah Jenkins",
   "due": "2027-01-14",
   "status": "open",
   "by": "Sarah Jenkins",
   "on": "2027-01-06"
  }
 ],
 "requests": [
  {
   "no": "REQ-012",
   "title": "AI assistant for customer service",
   "kind": "Request",
   "urgency": "Medium",
   "size": "S",
   "requester": "Amara Diallo",
   "unit": "Customer Service",
   "portfolio": "Customer & Digital",
   "state": "Submitted",
   "on": "2027-01-13",
   "cost": 70000,
   "capex": 0,
   "needed": "2027-06-30",
   "type": "PRO",
   "problem": "One in three calls asks for something that is already in the help pages.",
   "benefit": "Customers get an answer at once, and the team has time for the difficult cases.",
   "scope": "Questions about orders, delivery times and returns, in English and German.",
   "success": "- 30 % of questions solved without an agent",
   "value": 90000,
   "vtype": "Cost saving",
   "roles": [
    [
     "IT",
     "Developer",
     40
    ],
    [
     "Business",
     "Business Analyst",
     20
    ]
   ],
   "funding": "Needs budget",
   "node": 23
  },
  {
   "no": "REQ-011",
   "title": "Digital visitor check-in at all sites",
   "kind": "Idea",
   "urgency": "Medium",
   "size": "M",
   "requester": "Rachel Wu",
   "unit": "IT Security",
   "portfolio": "IT & Infrastructure",
   "state": "Submitted",
   "on": "2027-01-12",
   "support": 23,
   "problem": "Visitors sign a paper book that anyone can read.",
   "benefit": "A tablet at the reception prints the badge and tells the host."
  },
  {
   "no": "REQ-010",
   "title": "Check supplier bank data before payment",
   "kind": "Request",
   "urgency": "High",
   "size": "S",
   "requester": "Elena Garcia",
   "unit": "Accounting",
   "portfolio": "Finance & Corporate",
   "state": "In review",
   "on": "2027-01-06",
   "cost": 45000,
   "capex": 15000,
   "needed": "2027-05-31",
   "type": "ORG",
   "mandatory": "Audit finding 2026-14, to be closed by 31 May 2027",
   "problem": "Changed bank details are confirmed by phone and noted by hand.",
   "benefit": "Every change is checked against the bank register before the first payment.",
   "scope": "All suppliers of the group, new and changed bank details.",
   "success": "- 100 % of changes checked\n- No payment to an unchecked account",
   "value": 40000,
   "vtype": "Risk reduction",
   "roles": [
    [
     "IT",
     "Integration Specialist",
     25
    ],
    [
     "Business",
     "Business Analyst",
     15
    ]
   ],
   "funding": "Budget already planned",
   "node": 111
  },
  {
   "no": "REQ-009",
   "title": "Laptop replacement 2027",
   "kind": "Request",
   "urgency": "High",
   "size": "L",
   "requester": "Felix Braun",
   "unit": "IT Operations",
   "portfolio": "IT & Infrastructure",
   "state": "Submitted",
   "on": "2027-01-08",
   "cost": 480000,
   "capex": 420000,
   "needed": "2027-09-30",
   "type": "ORG",
   "problem": "310 laptops leave support in October 2027.",
   "benefit": "All devices stay under support and start in less than a minute.",
   "scope": "310 laptops at five sites, including data transfer and disposal.",
   "success": "- No device without support after September",
   "roles": [
    [
     "IT",
     "",
     90
    ]
   ],
   "funding": "Budget already planned",
   "node": 112
  },
  {
   "no": "REQ-008",
   "title": "Predictive maintenance for packaging lines",
   "kind": "Request",
   "urgency": "High",
   "size": "M",
   "requester": "Liam O'Connor",
   "unit": "Manufacturing",
   "portfolio": "Operations & Supply Chain",
   "state": "In review",
   "on": "2027-01-05",
   "cost": 150000,
   "capex": 110000,
   "needed": "2027-10-31",
   "type": "PRO",
   "problem": "Unplanned stops on the three packaging lines cost about 260 production hours last year.",
   "benefit": "Sensors warn the shift lead two days before a likely failure.",
   "scope": "Vibration and temperature sensors on lines 1 to 3. Not included: the filling lines.",
   "success": "- Unplanned stops down from 46 to 23 a year",
   "value": 120000,
   "vtype": "Cost saving",
   "roles": [
    [
     "IT",
     "Developer",
     60
    ],
    [
     "IT",
     "Architect",
     10
    ],
    [
     "Quality",
     "",
     30
    ]
   ],
   "funding": "Needs budget",
   "node": 12
  },
  {
   "no": "REQ-007",
   "title": "Shared e-bikes for visits between sites",
   "kind": "Idea",
   "urgency": "Medium",
   "size": "M",
   "requester": "Olivia White",
   "unit": "Change Office",
   "portfolio": "Operations & Supply Chain",
   "state": "Submitted",
   "on": "2027-01-11",
   "support": 14,
   "problem": "Sites A and B are 3 km apart; most people drive.",
   "benefit": "Less parking pressure and fewer short car trips."
  },
  {
   "no": "REQ-006",
   "title": "Contract workspace with reminders",
   "kind": "Request",
   "urgency": "Medium",
   "size": "M",
   "requester": "Maya Kapoor",
   "unit": "Legal",
   "portfolio": "Finance & Corporate",
   "state": "Approved",
   "on": "2026-12-03",
   "decided": "2026-12-17",
   "decidedBy": "Sarah Jenkins",
   "cost": 180000,
   "capex": 60000,
   "needed": "2027-08-31",
   "type": "PRO",
   "problem": "Contracts lie in seven folders; last year three renewed without anyone noticing.",
   "benefit": "All contracts in one place, with a reminder before each notice date.",
   "scope": "Supplier and rental contracts of the group. Not included: employment contracts.",
   "success": "- 100 % of running contracts recorded\n- No unwanted renewal",
   "value": 65000,
   "vtype": "Cost saving",
   "roles": [
    [
     "IT",
     "Developer",
     45
    ],
    [
     "Business",
     "Business Analyst",
     30
    ]
   ],
   "funding": "Needs budget",
   "node": 112,
   "comment": "Approved. The budget is requested for the second half of 2027."
  },
  {
   "no": "REQ-005",
   "title": "Test bench for wireless sensors",
   "kind": "Request",
   "urgency": "Medium",
   "size": "M",
   "requester": "Henrik Lindqvist",
   "unit": "R&D",
   "portfolio": "Product Engineering",
   "state": "Submitted",
   "on": "2027-01-14",
   "cost": 95000,
   "capex": 90000,
   "needed": "2027-07-31",
   "type": "RES",
   "problem": "Radio tests are booked at an outside laboratory with four weeks of waiting time.",
   "benefit": "Tests in house within two days.",
   "scope": "One shielded chamber with measuring equipment.",
   "success": "- 80 % of radio tests in house",
   "roles": [
    [
     "Quality",
     "Test Analyst",
     20
    ]
   ],
   "funding": "Needs budget",
   "node": 31
  },
  {
   "no": "REQ-004",
   "title": "Short survey after each delivery",
   "kind": "Request",
   "urgency": "Low",
   "size": "S",
   "requester": "Hannah Novak",
   "unit": "Sales",
   "portfolio": "Customer & Digital",
   "state": "Parked",
   "on": "2026-11-24",
   "look": "2027-03-01",
   "cost": 20000,
   "capex": 0,
   "problem": "We hear about bad deliveries only when customers complain.",
   "benefit": "Problems per region become visible within a day.",
   "scope": "One question by e-mail, results per region.",
   "success": "- 20 % of customers answer",
   "comment": "Good idea, but not before the customer portal is live."
  },
  {
   "no": "REQ-003",
   "title": "Energy meters in the warehouses",
   "kind": "Request",
   "urgency": "Medium",
   "size": "S",
   "requester": "Devon Clark",
   "unit": "Logistics",
   "portfolio": "Operations & Supply Chain",
   "state": "Returned",
   "on": "2026-12-10",
   "ask": "Which halls first? Please add a rough cost per hall.",
   "cost": 45000,
   "capex": 38000,
   "problem": "Heating and lighting use is known only once a year, from the bill.",
   "benefit": "We see where energy is wasted and can cut it by 10 %.",
   "scope": "Meters for halls 1 to 4.",
   "success": "- Use per hall visible every day",
   "value": 30000,
   "vtype": "Cost saving",
   "node": 14
  },
  {
   "no": "REQ-002",
   "title": "Second ERP test system",
   "kind": "Request",
   "urgency": "Medium",
   "size": "M",
   "requester": "Kenji Sato",
   "unit": "IT Operations",
   "portfolio": "IT & Infrastructure",
   "state": "Rejected",
   "on": "2026-11-18",
   "decided": "2026-11-30",
   "decidedBy": "Sarah Jenkins",
   "comment": "Covered by the ERP-201 test plan since November.",
   "cost": 60000,
   "capex": 0,
   "problem": "Two teams share one test system.",
   "benefit": "Teams test in parallel."
  },
  {
   "no": "REQ-001",
   "title": "Dock appointment scheduling",
   "kind": "Request",
   "urgency": "High",
   "size": "M",
   "requester": "Liam O'Connor",
   "unit": "Logistics",
   "portfolio": "Operations & Supply Chain",
   "state": "Converted",
   "on": "2026-11-12",
   "decided": "2026-12-02",
   "decidedBy": "Marcus Brody",
   "project": "OPS-304",
   "cost": 150000,
   "capex": 90000,
   "needed": "2027-09-30",
   "type": "PRO",
   "problem": "Lorries wait 55 minutes on average because all arrive before nine.",
   "benefit": "Carriers book their slot online, so lorries no longer queue.",
   "scope": "The 14 docks of sites A and B.",
   "success": "- Waiting time down to 20 minutes",
   "value": 85000,
   "vtype": "Cost saving",
   "node": 12,
   "comment": "Approved. Start in February, after the peak season."
  }
 ],
 "benefits": [
  {
   "id": 1,
   "node": 13,
   "title": "Working days to close the month",
   "type": "Cost saving",
   "owner": "Elena Rostova",
   "unit": "days",
   "base": 8,
   "target": 5,
   "by": "2027-10-31",
   "expected": 160000,
   "project": "FIN-601",
   "state": "Realising",
   "log": [
    {
     "on": "2027-01-11",
     "v": 6,
     "money": 70000,
     "note": "December close, first one with automatic invoices."
    },
    {
     "on": "2026-12-10",
     "v": 8,
     "money": 0,
     "note": "Before go-live."
    }
   ]
  },
  {
   "id": 2,
   "node": 13,
   "title": "Invoices posted without typing",
   "type": "Cost saving",
   "owner": "Elena Garcia",
   "unit": "%",
   "base": 12,
   "target": 85,
   "by": "2027-07-15",
   "expected": 95000,
   "project": "FIN-601",
   "state": "Realising",
   "review": "2027-07-08",
   "log": [
    {
     "on": "2027-01-07",
     "v": 81,
     "money": 60000,
     "note": "Three weeks after go-live."
    }
   ]
  },
  {
   "id": 3,
   "node": 12,
   "title": "Kilometres per delivery stop",
   "type": "Cost saving",
   "owner": "Marcus Brody",
   "unit": "km",
   "base": 9.4,
   "target": 7.5,
   "by": "2027-09-30",
   "expected": 140000,
   "project": "LOG-302",
   "state": "Expected",
   "log": []
  },
  {
   "id": 4,
   "node": 12,
   "title": "Picking errors",
   "type": "Cost saving",
   "owner": "Marcus Brody",
   "unit": "%",
   "base": 2.1,
   "target": 0.5,
   "by": "2027-12-31",
   "expected": 210000,
   "project": "OPS-301",
   "state": "Expected",
   "log": []
  },
  {
   "id": 5,
   "node": 21,
   "title": "Orders placed online",
   "type": "Revenue",
   "owner": "Jessica Miller",
   "unit": "%",
   "base": 18,
   "target": 60,
   "by": "2027-12-31",
   "expected": 320000,
   "project": "CRM-202",
   "state": "Expected",
   "log": [
    {
     "on": "2027-01-14",
     "v": 21,
     "money": 0,
     "note": "Pilot customers only."
    }
   ]
  },
  {
   "id": 6,
   "node": 112,
   "title": "Accounts with strong sign-in",
   "type": "Risk reduction",
   "owner": "Rachel Wu",
   "unit": "%",
   "base": 34,
   "target": 100,
   "by": "2026-12-31",
   "expected": null,
   "project": "CYB-203",
   "state": "Realising",
   "log": [
    {
     "on": "2026-12-22",
     "v": 97,
     "money": null,
     "note": "Contractor accounts follow in February."
    }
   ]
  }
 ],
 "timeAway": {
  "Sarah Jenkins": {
   "2026-12": 7,
   "2027-02": 5
  },
  "Devon Clark": {
   "2026-12": 5,
   "2027-03": 10
  },
  "Rachel Wu": {
   "2026-10": 8,
   "2027-02": 4
  },
  "Nina Schulz": {
   "2027-01": 5
  },
  "Olivia White": {
   "2027-02": 10
  },
  "Felix Braun": {
   "2027-04": 6
  },
  "Priya Kumar": {
   "2026-12": 8
  },
  "Tom Becker": {
   "2027-01": 3,
   "2027-05": 5
  }
 },
 "setup": {
  "gates": {
   "PRO": "on",
   "ORG": "on",
   "RES": "on"
  }
 }
};
