# LifeBridge — One Platform. Three Solutions. Real Impact.

A full-stack, responsive, production-structured social-impact web application created for a university **Design Thinking Lab**. LifeBridge directly connects citizens, students, and consumers with practical workflows, verified official channels, and secure persistent tools.

---

## 1. Problem Statement & Target Users

### The Problem
Citizens encounter serious friction across three everyday domains:
1. **Students** face scattered scholarship portals, opaque internship hiring, disorganized revision schedules, and predatory career counseling.
2. **Consumers & Citizens** confront defective products, withheld salaries, or cyber financial fraud without immediate procedural knowledge or structured notice drafting tools.
3. **Neighborhood Residents** lack transparent, indexed channels to document road potholes, broken streetlights, or sewage leaks with photographic evidence.

### Target Users
- **Undergraduate & Postgraduate Students**: Seeking scholarships, ATS-friendly resumes, organized study schedules, and transparent career pathways.
- **Consumers & Employees**: Needing formal legal notice templates and step-by-step guidance for statutory channels like the National Consumer Helpline (1915) or National Cyber Crime Portal (1930).
- **Civic Communities**: Tracking localized public infrastructure defects with unique reference numbers and GPS verification.

---

## 2. Three Main Solution Modules

### 🎓 Pillar 1: Student Support
- **Scholarships Explorer**: Searchable directory filtered by education level and discipline, required document checklists, and MongoDB bookmarks.
- **Internship Finder**: Technical & research internship opportunities filtered by field, work mode, and skill level.
- **Interactive Resume Builder**: 6-step wizard (Personal, Education, Skills, Projects, Experience, Certifications) with live preview, MongoDB draft persistence, formatted text copy, and clean print/PDF export.
- **Study Planner & Task Tracker**: Semester schedule planner with weekly study capacities, subject colors, task priorities, progress meters, and daily/weekly filters.
- **Career Guidance Engine**: Transparent rule-based evaluator aligning student proficiencies with 4-month milestone roadmaps and beginner project ideas.
- **Academic Problem Solver**: Diagnostic checklists addressing exam preparation, complex subject difficulty, and time management.
- **Project & Skill Roadmaps**: Hands-on full-stack, AI, and cybersecurity blueprints with milestones and learning outcomes.

### ⚖️ Pillar 2: Legal Help and Guidance
- **Consumer Grievance Intake**: Procedural steps under the Consumer Protection Act, document checklists, and verified National Consumer Helpline (`consumerhelpline.gov.in`) links.
- **Cybercrime & Online Fraud**: Immediate golden-hour protocols for UPI scams, banking phishing, and unauthorized debits with National Cyber Crime Reporting Portal (`cybercrime.gov.in`) integration.
- **Salary & Workplace Disputes**: Remedies for unpaid wages and employment contract concerns under the Labour Commissioner portal.
- **Rental & Housing Disputes**: Security deposit return notices and tenancy procedures.
- **Legal Aid Finder**: National Legal Services Authority (NALSA `15100` / `nalsa.gov.in`) free legal defense counsel guidelines.
- **Complaint Letter Generator**: Multi-field formal notice drafter with live preview, editable output, MongoDB draft persistence, and print/export capabilities.
- **Appropriate Authority Finder**: Maps dispute categories directly to their statutory commissions and tribunals.

### 🚧 Pillar 3: Public Problem Reporter
- **Civic Issue Intake**: Preselected categories (Pothole or Damaged Road, Broken Streetlight, Garbage Accumulation, Drainage or Sewage Problem, Water Leakage, Damaged Footpath, Other).
- **Device Geolocation**: Browser GPS integration with explicit permission handling.
- **Photo Attachments**: Client-side preview and file size validation (< 5MB).
- **Unique Reference Numbers**: Server-generated unique tracking codes (e.g. `LB-2026-X8K921`).
- **Data Privacy**: Private phone numbers and personal emails are stored securely and strictly stripped from public feeds.
- **Community Incident Feed**: Searchable and filterable public reports feed.
- **Status Progression**: Status history timeline (Received by LifeBridge, Under Review, In Progress, Resolved).

---

## 3. Technology Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, React Router v6, Lucide React, Axios.
- **Backend**: Node.js, Express.js, TypeScript, Mongoose (MongoDB ODM), bcryptjs, JSON Web Tokens (JWT), Cookie-Parser, Helmet, CORS, Express-Rate-Limit.
- **Database**: MongoDB Atlas (with local automated fallback via `mongodb-memory-server` for instant offline testing and zero-setup evaluation).
- **Architecture**: REST API with JWT HTTP-only cookies, strict user-isolation checks (IDOR protection), and rate-limiting.

---

## 4. Repository & Directory Structure

```
PROJECT/
├── backend/
│   ├── src/
│   │   ├── config.ts              # Environment configuration & ports
│   │   ├── db.ts                  # MongoDB Atlas connection & local dev fallback
│   │   ├── data/
│   │   │   └── sampleData.ts      # Scholarships, internships, projects, and public reports
│   │   ├── models/
│   │   │   ├── User.ts            # User schema with hashed passwords
│   │   │   ├── StudyPlan.ts       # User study plans & tasks
│   │   │   ├── ResumeDraft.ts     # User resume drafts
│   │   │   ├── SavedOpportunity.ts# User bookmarked opportunities
│   │   │   ├── LegalDraft.ts      # User legal complaint letters
│   │   │   └── PublicReport.ts    # Public civic grievance tickets
│   │   ├── middleware/
│   │   │   ├── auth.ts            # JWT authentication & IDOR authorization
│   │   │   └── errorHandler.ts    # Centralized error handler
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── studentController.ts
│   │   │   ├── legalController.ts
│   │   │   └── reportController.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   ├── studentRoutes.ts
│   │   │   ├── legalRoutes.ts
│   │   │   ├── reportRoutes.ts
│   │   │   └── searchRoutes.ts
│   │   └── index.ts               # Express application entrypoint
│   ├── test-suite.js              # Comprehensive 25-point automated test suite
│   ├── tsconfig.json
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.ts          # Axios client with withCredentials & auth headers
│   │   ├── context/
│   │   │   └── AuthContext.tsx    # Global session & authentication state
│   │   ├── components/
│   │   │   ├── Navbar.tsx         # Responsive header with bridge logo & navigation
│   │   │   ├── Footer.tsx         # Footer with disclaimers & statutory links
│   │   │   ├── ProtectedRoute.tsx # Route guard for private pages
│   │   │   ├── GlobalSearchModal.tsx # Live modal search
│   │   │   └── UniversalProblemSelector.tsx # Rule-based problem navigator
│   │   ├── pages/
│   │   │   ├── Home.tsx           # Homepage with hero, category cards, & how it works
│   │   │   ├── Login.tsx          # User login
│   │   │   ├── Register.tsx       # User registration
│   │   │   ├── ForgotPassword.tsx # Password recovery guidelines
│   │   │   ├── Dashboard.tsx      # Authenticated user dashboard
│   │   │   ├── Profile.tsx        # Profile management & password change
│   │   │   ├── MyActivity.tsx     # Tabbed dossier of all user records
│   │   │   ├── Resources.tsx      # Searchable official resource directory
│   │   │   ├── Privacy.tsx        # Data governance policy
│   │   │   ├── Terms.tsx          # Statutory terms & limitations
│   │   │   ├── student/           # Student support pages (Scholarships, Internships, Resume, Study Planner, Career, Academic Solver, Projects)
│   │   │   ├── legal/             # Legal help pages (LegalHome, LetterGenerator)
│   │   │   └── public/            # Public problem pages (Feed, NewReport, MyReports, ReportDetail)
│   │   ├── types.ts               # Shared TypeScript interface definitions
│   │   ├── index.css              # Tailwind directives & typography
│   │   ├── App.tsx                # App routing configuration
│   │   └── main.tsx
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── tsconfig.json
│   └── package.json
├── package.json                   # Root package script runner
├── .gitignore
├── .env.example
└── README.md
```

---

## 5. Prerequisites & Local Installation

### Prerequisites
- Node.js v18+ or v20+
- npm v9+

### Setup Commands

1. **Clone or navigate to the workspace**:
   ```bash
   cd /Users/akshithkumar/Desktop/PROJECT
   ```

2. **Install backend dependencies**:
   ```bash
   cd backend && npm install
   ```

3. **Install frontend dependencies**:
   ```bash
   cd ../frontend && npm install
   ```

---

## 6. Running the Application Locally

### Running the Backend:
```bash
cd backend
npm run dev
# Server will listen on http://localhost:5001 (or process.env.PORT)
# Health check available at: http://localhost:5001/api/health
```

### Running the Frontend:
```bash
cd frontend
npm run dev
# Vite dev server will launch at http://localhost:5173
```

Open your browser to `http://localhost:5173`. The Vite dev server automatically proxies `/api` requests to `http://localhost:5001`.

---

## 7. MongoDB Atlas Configuration

LifeBridge connects directly to your MongoDB Atlas cluster when configured in `.env`.

### Setting up MongoDB Atlas:
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Database Access**, create a user with read/write privileges.
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) or your IP address.
4. Obtain your connection URI:
   `mongodb+srv://<username>:<password>@cluster0.mongodb.net/lifebridge?retryWrites=true&w=majority`
5. Create a `backend/.env` file:
   ```env
   PORT=5001
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/lifebridge?retryWrites=true&w=majority
   CLIENT_URL=http://localhost:5173
   JWT_SECRET=your_long_random_secret_string
   NODE_ENV=development
   ```

> **Note on Zero-Configuration Local Testing:**
> If `MONGODB_URI` is omitted or temporarily unreachable, LifeBridge automatically initializes a local in-memory MongoDB storage layer. All Mongoose schemas, queries, validation rules, unique indexes, and user-isolation checks run smoothly out-of-the-box. Check `/api/health` to view the active database connection source.

---

## 8. Automated Test Suite & Verification

LifeBridge includes an end-to-end automated test runner covering all critical flows:
- User registration with normalized email and password hashing check
- Duplicate email rejection (409 Conflict)
- Invalid credential rejection (401 Unauthorized)
- Valid login and session restoration via HTTP-only cookie
- Protected route unauthenticated rejection
- **Cross-user isolation (IDOR verification)**: User B is strictly denied access or deletion rights to User A's study plans, resumes, and legal drafts
- Public problem report generation with unique `LB-2026-` reference codes
- Public report feed data sanitization (verifying private contact numbers/emails are never leaked)
- Universal problem selector rule engine routing
- Unified global keyword search

### Run the tests:
```bash
node backend/test-suite.js
```
Expected output:
```
====================================================
   STARTING LIFEBRIDGE COMPREHENSIVE TEST SUITE     
====================================================
  [PASS] Health check endpoint returns status healthy
  [PASS] Database connection is live and active
  ...
  [PASS] Unified search returns indexed scholarship records
====================================================
 TEST RUN COMPLETE: 25 PASSED, 0 FAILED 
====================================================
```

---

## 9. API Endpoints Reference

### Authentication
| Method | Route | Description | Auth Required |
|---|---|---|---|
| POST | `/api/auth/register` | Register new user account | No |
| POST | `/api/auth/login` | Login and set HTTP-only cookie | No |
| POST | `/api/auth/logout` | Clear session cookie | No |
| GET | `/api/auth/me` | Fetch authenticated user | Yes |
| PATCH | `/api/auth/profile` | Update user name & phone | Yes |
| PATCH | `/api/auth/change-password` | Update account password | Yes |

### Student Support
| Method | Route | Description | Auth Required |
|---|---|---|---|
| GET | `/api/students/scholarships` | Search & filter scholarships | No |
| GET | `/api/students/internships` | Search & filter internships | No |
| GET | `/api/students/projects` | Skill development blueprints | No |
| POST | `/api/students/career-guidance` | Rule-based career evaluator | No |
| GET | `/api/students/study-plans` | Fetch user's study plans | Yes |
| POST | `/api/students/study-plans` | Create a new study plan | Yes |
| PATCH | `/api/students/study-plans/:id` | Update study plan / tasks | Yes (Owner) |
| DELETE | `/api/students/study-plans/:id` | Delete study plan | Yes (Owner) |
| GET | `/api/students/resumes` | Fetch user's resume drafts | Yes |
| POST | `/api/students/resumes` | Create new resume draft | Yes |
| PATCH | `/api/students/resumes/:id` | Update resume draft | Yes (Owner) |
| DELETE | `/api/students/resumes/:id` | Delete resume draft | Yes (Owner) |
| GET | `/api/students/saved-opportunities`| Fetch bookmarked items | Yes |
| POST | `/api/students/saved-opportunities`| Bookmark scholarship/internship | Yes |
| DELETE | `/api/students/saved-opportunities/:id`| Remove bookmark | Yes (Owner) |

### Legal Help
| Method | Route | Description | Auth Required |
|---|---|---|---|
| GET | `/api/legal/guidance` | Knowledge base & helplines | No |
| POST | `/api/legal/generate-letter` | Format formal notice template | No |
| GET | `/api/legal/drafts` | Fetch user's legal notice drafts | Yes |
| POST | `/api/legal/drafts` | Save legal notice draft | Yes |
| PATCH | `/api/legal/drafts/:id` | Update legal notice draft | Yes (Owner) |
| DELETE | `/api/legal/drafts/:id` | Delete legal notice draft | Yes (Owner) |

### Public Problem Reporter
| Method | Route | Description | Auth Required |
|---|---|---|---|
| GET | `/api/reports/public` | Sanitized public community feed | No |
| GET | `/api/reports/mine` | User's private logged reports | Yes |
| POST | `/api/reports` | Submit civic problem report | Optional (attaches if logged in) |
| GET | `/api/reports/:id` | View report detail & history | Public if visible / Owner if private |
| PATCH | `/api/reports/:id/status` | Update incident status | Yes |

### Search & Health
| Method | Route | Description | Auth Required |
|---|---|---|---|
| GET | `/api/health` | Service & DB status check | No |
| GET | `/api/search` | Unified global search | No |
| POST | `/api/search/classify-problem` | Universal rule classifier | No |
| GET | `/api/search/resources` | Official helplines directory | No |

---

## 10. Render Deployment Guide

Deploying LifeBridge to [Render](https://render.com) involves two services from the same repository:

### A. Backend Service (Render Web Service)
1. In the Render Dashboard, click **New + > Web Service**.
2. Connect your Git repository (`pogulaaashrith67-dotcom/LifeBridge`).
3. Configure the service parameters:
   - **Name**: `lifebridge-backend` (or your choice)
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install --include=dev && npm run build`
   - **Start Command**: `npm start`
4. Add **Environment Variables** (under *Environment* tab):
   - `NODE_ENV`: `production`
   - `PORT`: `5001` (Render provides this automatically; if custom, set 5001)
   - `MONGODB_URI`: `<Your MongoDB Atlas Connection String>` *(ensure Atlas Network Access allows `0.0.0.0/0`)*
   - `CLIENT_URL`: `https://<your-frontend-static-site>.onrender.com` *(exact frontend URL without trailing slash)*
   - `JWT_SECRET`: `<A secure random string of at least 16 characters, e.g. generated with 'openssl rand -hex 32'>`

### B. Frontend Service (Render Static Site)
1. In the Render Dashboard, click **New + > Static Site**.
2. Connect your Git repository (`pogulaaashrith67-dotcom/LifeBridge`).
3. Configure the static site parameters:
   - **Name**: `lifebridge-frontend` (or your choice)
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Add **Environment Variables** (under *Environment* tab):
   - `VITE_API_URL`: `https://<your-backend-web-service>.onrender.com`
     *(The frontend will automatically route requests to `https://<your-backend-web-service>.onrender.com/api`)*
5. Configure **Client-Side Routing (SPA Refresh Support)**:
   - Under **Redirects/Rewrites**, click **Add Rule**:
     - **Type**: `Rewrite`
     - **Source**: `/*`
     - **Destination**: `/index.html`
   - *(Note: A fallback `public/_redirects` file is also included in the repository).*

---

## 11. Design Thinking Lab Presentation Demo Flow

To demonstrate the application live:
1. **Explore the Homepage**:
   - Review the bridge brand identity, tagline, and three category cards.
   - Enter a query into the **Universal Problem Navigator** (e.g. *"Broken road pothole"* or *"defective phone"*) to observe transparent rule-based routing.
2. **Registration & Session**:
   - Navigate to `/register` and create an account.
   - Verify the session establishes immediately and redirects to `/dashboard`.
3. **Student Support**:
   - Open `/student-support` and save a scholarship to your bookmarks.
   - Open `/student-support/study-planner` and create a study plan with tasks; toggle completion to see the progress bar dynamically recalculate and persist.
   - Open `/student-support/resume-builder`, fill in education and skills, view live ATS preview, and save the draft.
4. **Legal Help**:
   - Open `/legal-help`, review NCH 1915 & Cybercrime 1930 procedures.
   - Launch `/legal-help/letter-generator`, generate a formal notice, edit the text, and save the draft.
5. **Civic Problem Reporter**:
   - Open `/public-problems/new`, click *"Use Current Device GPS"*, attach an image, and submit a pothole report.
   - View the generated reference number (`LB-2026-XXXXXX`) and confirmation disclaimer.
   - Check `/public-problems/my-reports` to view the status history.
6. **Persistence & User Isolation**:
   - Log out and log back in to confirm all saved plans, drafts, and tickets persist.

---

## 12. License & University Attribution

Developed for the university **Design Thinking Lab**.
Empowering citizens through human-centered engineering and open access to practical solutions.
