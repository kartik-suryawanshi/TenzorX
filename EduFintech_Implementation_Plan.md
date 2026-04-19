# 🎓 EduFinStack — Unified Student Engagement Platform
## Complete Implementation Plan v2.0

---

## ✅ Answers to Open Questions

### Q1: n8n Workflows — CRM or Generic?
**Decision: Generic Webhook + Email (with Mailchimp bridge)**
- Use generic HTTP Webhooks so any CRM can plug in later
- For demo: n8n → Gmail SMTP + WhatsApp via Twilio Sandbox (free)
- Mailchimp free tier for email sequences (1,000 contacts free)
- HubSpot is overkill for a prototype — adds auth complexity with zero demo value

### Q2: UI Color Palette
**Decision: Deep Navy (#0A0F1E) + Electric Indigo (#4F46E5) + Gold (#F59E0B)**
- Premium fintech feel, not generic SaaS purple
- Dark base with luminous accents = trust + aspiration (exactly what students feel about studying abroad)
- Secondary: Teal (#06B6D4) for AI elements, Slate grays for text hierarchy

### Q3: Collaborated Banks — Static List?
**Decision: Yes, curated static JSON for 15 top global universities × top Indian lenders**
- Universities: MIT, Stanford, Oxford, Cambridge, NUS, TU Munich, UBC, IITs, ISB, BITS
- Banks per university: SBI Scholar, HDFC Credila, Axis Bank, ICICI Bank, Avanse, Auxilo, InCred, MPower (for USA/Canada)
- Logic: `university_country → filter bank list` (rule-based, no API needed for demo)

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    STUDENT BROWSER                       │
│   React/Vite SPA  ←→  Firebase Realtime DB             │
│   (Landing → Dashboard → Modules → Loan Portal)         │
└──────────────────┬──────────────────────────────────────┘
                   │ REST / Webhook
┌──────────────────▼──────────────────────────────────────┐
│              n8n AUTOMATION ENGINE                       │
│  Workflow 1: Acquisition  (Landing → Welcome email)     │
│  Workflow 2: Nurture      (Weekly nudges by stage)      │
│  Workflow 3: Conversion   (Admission >80% → Loan flow)  │
│  Workflow 4: Re-engagement(Dormant >7 days → Push)      │
│  Workflow 5: Analytics    (Funnel tracking → Airtable)  │
└──────────────────┬──────────────────────────────────────┘
                   │ API Calls
┌──────────────────▼──────────────────────────────────────┐
│              AI SERVICES LAYER                           │
│  Gemini 1.5 Flash (free tier) — Mentor Chat             │
│  Gemini Pro Vision — Document check (optional)          │
│  Rule Engine (JS) — Admission Probability               │
│  OpenAI (fallback) — Content generation                 │
└─────────────────────────────────────────────────────────┘
```

---

## 📦 Tech Stack (Final)

| Layer | Tool | Why |
|-------|------|-----|
| Frontend | React + Vite | Fast dev, component reuse |
| Styling | Tailwind CSS + custom CSS vars | Utility + design system |
| State | Zustand | Lightweight, no Redux boilerplate |
| DB | Firebase Realtime DB (free tier) | Real-time updates, easy auth |
| Auth | Firebase Auth (Google SSO) | One-click login for students |
| Automation | n8n Cloud (free 5 workflows) | Visual builder, zero backend code |
| LLM | Gemini 1.5 Flash API (free 60 RPM) | No cost for demo |
| Charts | Recharts | Works with React, no license |
| Email | Gmail SMTP via n8n | Free, reliable |
| WhatsApp | Twilio Sandbox | Free 1000 msgs/month |
| Analytics | Airtable (free tier) | Visual funnel dashboard |
| Hosting | Vercel (free) | 1-click deploy from GitHub |

---

## 🎯 Feature Set (Expanded)

### A. AI Engagement Layer

#### 1. AI Career Navigator (NEW: Psychometric + Academic)
- 8-step wizard: background → goals → budget → risk appetite → lifestyle
- Outputs: Top 3 country matches, Top 5 university matches, Top 3 course matches
- Powered by: Gemini Pro (structured JSON output)
- Bonus: Personality archetype ("The Researcher", "The Entrepreneur")

#### 2. ROI & Loan Calculator (ENHANCED)
- Input: Country, Course, University tier, Family income
- Output: 10-year salary projection chart, Break-even year, Loan EMI overlay
- Visual: Recharts area chart (Salary curve vs Loan burden curve)
- Toggle: With scholarship vs Without scholarship

#### 3. Admission Probability Predictor (ENHANCED)
- Inputs: GRE/GMAT/IELTS/TOEFL, GPA/CGPA, Work exp, Projects, LOR strength
- Algorithm: Rule-based scoring + LLM interpretation of profile
- Output: Probability %, Weak areas with specific fix suggestions
- Comparison: "Your profile vs last year's admitted batch at [University]"

#### 4. Application Timeline Generator (NEW)
- Input: Target intake (Jan/Sep), Current date
- Output: Visual Gantt-style timeline
  - T-18 months: GRE prep
  - T-12 months: University research
  - T-9 months: SOP drafting
  - T-6 months: Applications open
  - T-3 months: Visa filing
  - T-0: Departure checklist

#### 5. AI Mentor / Copilot (ENHANCED)
- Persistent chat with memory (Firebase stores conversation)
- Knows student's profile, shortlist, and application stage
- Answers: "Which GRE score do I need for NUS?", "Compare SBI vs HDFC loan"
- Escalation: "Talk to a counsellor" → triggers n8n human-handoff workflow

#### 6. Entrance Exam Hub (NEW — your idea, fully built)
- Countdown timers for GRE, GMAT, IELTS, TOEFL, SAT
- Cutoff lists per university (static JSON, curated)
- Registration links + fee info
- "Set reminder" → triggers n8n email/WhatsApp reminder workflow

#### 7. University Comparison Tool (NEW)
- Side-by-side compare up to 3 universities
- Dimensions: Tuition, Living cost, Job placement %, Visa success rate, Loan availability
- "Add to shortlist" button → updates student profile in Firebase

#### 8. SOP & Essay Assistant (NEW — high value)
- Input: University, Program, Student background
- Output: SOP outline + opening paragraph draft (Gemini)
- "Improve my draft" — paste and get feedback
- Plagiarism awareness note

#### 9. Visa Success Estimator (NEW)
- Input: Country, Loan amount, Bank, Financial documents available
- Output: Visa approval probability (rule-based)
- Tips: What documents increase your chances

#### 10. Scholarship Finder (NEW)
- Curated database of 50+ scholarships (Indian students abroad)
- Filter by: Country, Course, Merit/Need-based, Deadline
- "Match me" → AI picks top 5 based on student profile

### B. Loan Conversion Portal

#### 11. Loan Eligibility Estimator
- Input: Course, University, Co-applicant income, Collateral
- Output: Eligible loan amount, Interest rate range, Moratorium period
- Banks shown: Filtered by university (your collaborated banks feature)

#### 12. Bank Matcher (University-specific)
- Static JSON: `{ "MIT": ["HDFC Credila", "Avanse", "MPower"], "IIT Delhi": ["SBI Scholar", "HDFC Credila", "Axis"] }`
- Shows: Interest rate, Processing fee, Max amount, Special features
- "Apply Now" → captures lead → triggers n8n Conversion Workflow

#### 13. AI Document Checklist Assistant
- Input: Bank chosen, Country, Course type
- Output: Dynamic document checklist
- "Upload & Check" (optional Gemini Vision): validates document completeness
- Downloads: Checklist as PDF

#### 14. EMI Planner
- Visual EMI schedule (month-by-month table)
- Moratorium toggle, Prepayment simulator
- "Share with family" → generates PDF summary

### C. Growth Loop (Zero Human Intervention)

#### n8n Workflow 1 — Acquisition
```
Trigger: Webhook (form submit on landing page)
→ Create user record in Firebase
→ Gemini: Generate personalized welcome message
→ Send welcome email (name + top university match)
→ Send WhatsApp: "Your EduFinStack profile is ready 🎓"
→ Wait 24 hours
→ If no login: Send "Don't miss out" nudge
```

#### n8n Workflow 2 — Weekly Nurture (by stage)
```
Trigger: Every Monday 9 AM IST (Cron)
→ Fetch all users from Firebase
→ Split by stage: Explorer / Shortlisted / Applied / Admitted
→ Explorer: "3 universities matching your profile just opened apps"
→ Shortlisted: "GRE registration closes in 14 days for your batch"
→ Applied: "Track your application status — log update"
→ Admitted: "Congratulations! Start your loan journey now"
→ Send via Email + WhatsApp
```

#### n8n Workflow 3 — Conversion Trigger
```
Trigger: Firebase event (admission_prob > 80% OR status = "Admitted")
→ Gemini: Generate personalized loan recommendation
→ Send email: "You're 80% ready for [University] — here's your loan plan"
→ WhatsApp: Quick loan eligibility check link
→ Log in Airtable funnel
→ If clicked: Tag as "Hot Lead" in Firebase
→ Wait 3 days → If no action: Send follow-up
```

#### n8n Workflow 4 — Re-engagement
```
Trigger: Firebase: last_login > 7 days
→ Gemini: Pick most relevant re-engagement hook from profile
→ Email: "Your shortlist has updates — [University] just opened early apps"
→ If no response in 3 days: Downgrade to monthly cadence
```

#### n8n Workflow 5 — Analytics Pipeline
```
Trigger: Daily 11 PM
→ Fetch Firebase user stats
→ Calculate: DAU, Stage distribution, Conversion rate
→ Push to Airtable dashboard
→ If conversion_rate < 5%: Alert admin via email
```

---

## 📁 Folder Structure

```
edufinstack/
├── public/
│   └── og-image.png
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── TopBar.jsx
│   │   │   └── MobileNav.jsx
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Badge.jsx
│   │   │   └── Modal.jsx
│   │   └── modules/
│   │       ├── CareerNavigator.jsx
│   │       ├── ROICalculator.jsx
│   │       ├── AdmissionPredictor.jsx
│   │       ├── TimelineGenerator.jsx
│   │       ├── MentorChat.jsx
│   │       ├── ExamHub.jsx
│   │       ├── UniversityCompare.jsx
│   │       ├── SOPAssistant.jsx
│   │       ├── ScholarshipFinder.jsx
│   │       └── LoanPortal.jsx
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Onboarding.jsx
│   │   └── Profile.jsx
│   ├── lib/
│   │   ├── firebase.js
│   │   ├── gemini.js
│   │   ├── admissionEngine.js
│   │   └── universityData.js
│   ├── store/
│   │   └── userStore.js (Zustand)
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── n8n-workflows/
│   ├── 01_acquisition.json
│   ├── 02_nurture.json
│   ├── 03_conversion.json
│   ├── 04_reengagement.json
│   └── 05_analytics.json
├── data/
│   ├── universities.json
│   ├── banks.json
│   ├── scholarships.json
│   └── examDates.json
├── .env.example
├── vercel.json
└── README.md
```

---

## 🚀 Build Sequence (Hackathon Order)

| Priority | Module | Time Est. | Difficulty |
|----------|---------|-----------|------------|
| 1 | Landing page + Auth (Google SSO) | 2h | Easy |
| 2 | Dashboard with nudge cards | 2h | Easy |
| 3 | AI Mentor Chat (Gemini) | 2h | Medium |
| 4 | Admission Predictor | 1.5h | Medium |
| 5 | ROI Calculator + Chart | 1.5h | Medium |
| 6 | University data + Bank Matcher | 1h | Easy |
| 7 | Exam Hub + Scholarship Finder | 1h | Easy |
| 8 | Loan Portal | 1.5h | Medium |
| 9 | n8n Workflows (5 workflows) | 2h | Medium |
| 10 | Application Timeline + SOP helper | 1h | Easy |
| **Total** | | **~16h** | |

---

## 🔑 Environment Variables (.env)

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_DATABASE_URL=
VITE_GEMINI_API_KEY=
VITE_N8N_WEBHOOK_URL=
VITE_TWILIO_WHATSAPP_FROM=
```

---

## 📊 Demo Script (Judging Day)

1. **Land** on homepage → "Start Your Journey" CTA
2. **Sign in** with Google → Onboarding wizard (2 min)
3. **Dashboard** — shows personalized nudge "MIT deadline in 47 days"
4. **Career Navigator** — fill 3 questions → See university matches
5. **Admission Predictor** — enter GPA 3.7, GRE 320 → "78% for NUS"
6. **ROI Calculator** — show 10-year salary vs loan graph
7. **Exam Hub** — GRE countdown, IELTS cutoffs for shortlist
8. **AI Mentor** — ask "Compare SBI vs HDFC for NUS" → AI answers
9. **Loan Portal** — NUS selected → Shows HDFC Credila + Avanse → EMI plan
10. **n8n** — trigger Workflow 3 live: show email + WhatsApp sent in 10 seconds

**Total demo time: ~8 minutes. Every step is a working feature.**

---

## 🔒 Responsible AI Notes

- No medical/legal advice framing — all outputs are "estimates"
- LLM responses have "AI-generated" badge
- Data stored only with consent (Firebase auth required)
- GDPR-style: "Delete my data" option in profile
- Loan comparisons are informational, not financial advice

---

*Plan version 2.0 — Ready for execution*
