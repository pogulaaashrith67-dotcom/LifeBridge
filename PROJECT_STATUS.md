# LifeBridge — Project Status & Architecture Dossier

**LifeBridge — One Platform. Three Solutions. Real Impact.**  
*University Design Thinking Lab Social-Impact Web Application*

---

## 1. Executive Summary & Current Status
- **Status**: Production-Structured MVP Fully Implemented & Tested
- **Target Repository**: `https://github.com/pogulaaashrith67-dotcom/LifeBridge`
- **Primary Owner**: `pogulaaashrith67-dotcom`
- **Latest Verified Commit**: `824a51a` (Initial full-stack release)
- **Automated Test Results**: **25 Passed, 0 Failed** (End-to-End Test Suite)
- **Build Status**:
  - Frontend: **Vite + React + TypeScript** built in 1.37s (0 errors)
  - Backend: **Node.js + Express + TypeScript** compiled cleanly (0 errors)

---

## 2. Implemented Features Confirmed from Source Code

### A. Authentication & User Profile Security
- **Registration (`/register`)**: Validates name, normalized email, password length (>= 8 chars), password confirmation, optional phone; hashes passwords via `bcryptjs` (10 rounds); creates record in MongoDB; issues HTTP-only cookie.
- **Login (`/login`)**: Verifies against MongoDB; returns signed JWT in HTTP-only `SameSite: lax` cookie (with Bearer token fallback in response); redirects to requested protected route or dashboard.
- **Session Check & Persistence (`/api/auth/me`)**: Validates cookie on page refresh and restores active user state.
- **Logout (`/api/auth/logout`)**: Invalidates cookie and wipes frontend session state.
- **Profile Management (`/profile`)**: Update name and phone; change password with current password verification.
- **IDOR Protection & User Isolation**: All private database queries strictly match `user: req.user._id`. Users cannot view, edit, or delete another user's plans, drafts, or reports.

### B. Student Support Module (`/student-support`)
- **Scholarships Explorer**: Searchable and filterable by education level and discipline; verified eligibility criteria and document checklists; MongoDB opportunity bookmarking.
- **Internship Finder (`/student-support/opportunities`)**: Filters by technical field, work format (Remote, Hybrid, Onsite), and skill level; saves bookmarks to user account.
- **Interactive Resume Builder (`/student-support/resume-builder`)**: Multi-step wizard (Personal, Education, Skills, Projects, Experience, Certifications); live ATS-formatted preview; formatted text clipboard copy; MongoDB draft saving/loading; print/PDF export.
- **Study Planner & Task Tracker (`/student-support/study-planner`)**: Add subjects with custom colors; schedule tasks with priority (Low, Medium, High) and deadlines; live completion percentage meter; daily/weekly horizon filters; persistent in MongoDB.
- **Career Guidance Engine (`/student-support/career-guidance`)**: Transparent rule-based evaluator aligning student coursework and skills with 4-month milestone roadmaps and beginner projects.
- **Academic Problem Solver (`/student-support/academic-solver`)**: Diagnostic checklists and action plans for exam anxiety, complex subjects, time management, and group projects.
- **Project & Skill Roadmaps (`/student-support/projects`)**: Hands-on software engineering blueprints with milestone tracking for Web, AI, and Cybersecurity.

### C. Legal Help and Guidance Module (`/legal-help`)
- **Consumer Grievance Intake**: Step-by-step guidance under the Consumer Protection Act; evidence checklists; direct links to National Consumer Helpline (`consumerhelpline.gov.in` / 1915).
- **Cybercrime & Online Fraud**: Immediate golden-hour emergency guidance for UPI fraud, unauthorized transactions, and phishing; helpline 1930 and `cybercrime.gov.in`.
- **Salary & Workplace Disputes**: Remedies for delayed wages and labor commissioner portals (`samadhan.labour.gov.in`).
- **Rental & Housing Issues**: Security deposit refund procedures and tenancy guidelines.
- **Legal Aid Finder (NALSA)**: Free legal defense counsel eligibility rules (`nalsa.gov.in` / 15100).
- **Complaint Letter Generator (`/legal-help/letter-generator`)**: Formats formal legal notices from user particulars; inline editable textarea; clipboard copying; MongoDB draft persistence; print/PDF export.
- **Appropriate Authority Finder**: Maps dispute categories to designated statutory tribunals.

### D. Public Problem Reporter Module (`/public-problems`)
- **Civic Problem Intake (`/public-problems/new`)**: Category preselection, title, description, address, browser GPS coordinates integration with explicit permission handling, image uploads (< 5MB), and citizen consent validation.
- **Unique Tracking Reference**: Server-generated unique codes (`LB-2026-XXXXXX`).
- **Community Incident Feed (`/public-problems`)**: Filterable feed strictly sanitizing out private citizen phone numbers and email addresses.
- **My Reports (`/public-problems/my-reports`)**: User's private logged reports with status histories.
- **Report Details (`/public-problems/:id`)**: Status timeline and links to official municipal channels (CPGRAMS / MoHUA).

### E. Universal Problem Selector & Search
- **Homepage Universal Problem Navigator**: Prominent *"What problem are you facing today?"* widget with rule-based routing to exact destination modules.
- **Global Search Modal**: Header search bar searching across scholarships, internships, legal topics, and civic reports.
- **Resources Directory (`/resources`)**: Official government and educational helplines.
- **About Page (`/about`)**: University Design Thinking Lab methodology covering the 5 stages (*Empathize, Define, Ideate, Prototype, Test*), target personas, and scope.
- **Privacy Policy (`/privacy`)** & **Terms of Use (`/terms`)**: Data governance and statutory disclaimers.

---

## 3. Database Models & Schema Design (Mongoose)

1. **`User`** (`backend/src/models/User.ts`):
   - Fields: `name`, `email` (unique, lowercase, normalized), `passwordHash` (`select: false`), `phone`, `role` (`user` | `admin`), timestamps.
2. **`StudyPlan`** (`backend/src/models/StudyPlan.ts`):
   - Fields: `user` (ref User), `title`, `availableHoursPerWeek`, `subjects` (`[{ name, color }]`), `tasks` (`[{ title, subject, topic, dueDate, priority, completed }]`), timestamps.
3. **`ResumeDraft`** (`backend/src/models/ResumeDraft.ts`):
   - Fields: `user` (ref User), `templatePreference`, `personalInfo` (name, email, phone, location, summary, links), `education`, `skills`, `projects`, `experience`, `achievements`, timestamps.
4. **`SavedOpportunity`** (`backend/src/models/SavedOpportunity.ts`):
   - Fields: `user` (ref User), `opportunityId`, `opportunityType` (`scholarship` | `internship` | `project`), `title`, `organization`, `category`, `deadline`, `link`, `meta`, `savedDate`. Compound unique index on `(user, opportunityId, opportunityType)`.
5. **`LegalDraft`** (`backend/src/models/LegalDraft.ts`):
   - Fields: `user` (ref User), `draftTitle`, `issueCategory`, `recipient`, `incidentDate`, `referenceNumber`, `description`, `previousActions`, `desiredResolution`, `checklist`, `draftContent`, timestamps.
6. **`PublicReport`** (`backend/src/models/PublicReport.ts`):
   - Fields: `referenceNumber` (unique index, `LB-2026-XXXXXX`), `user` (ref User, optional), `category`, `title`, `description`, `area`, `cityDistrict`, `coordinates` (`lat`, `lng`), `dateObserved`, `imageUrl`, `status`, `statusHistory`, `visibilitySetting`, `contactPhone` (`select: false`), `contactEmail` (`select: false`), timestamps.

---

## 4. API Endpoints Map

- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, `PATCH /api/auth/profile`, `PATCH /api/auth/change-password`
- **Students**: `GET /api/students/scholarships`, `GET /api/students/internships`, `GET /api/students/projects`, `POST /api/students/career-guidance`, `GET/POST /api/students/study-plans`, `GET/PATCH/DELETE /api/students/study-plans/:id`, `GET/POST /api/students/resumes`, `GET/PATCH/DELETE /api/students/resumes/:id`, `GET/POST /api/students/saved-opportunities`, `DELETE /api/students/saved-opportunities/:id`
- **Legal**: `GET /api/legal/guidance`, `POST /api/legal/generate-letter`, `GET/POST /api/legal/drafts`, `GET/PATCH/DELETE /api/legal/drafts/:id`
- **Reports**: `GET /api/reports/public`, `GET /api/reports/mine`, `POST /api/reports`, `GET /api/reports/:id`, `PATCH /api/reports/:id/status`
- **Search & Health**: `GET /api/health`, `GET /api/search`, `POST /api/search/classify-problem`, `GET /api/search/resources`

---

## 5. Items Requiring Production Configuration

1. **MongoDB Atlas Connection**:
   - Set `MONGODB_URI` in `backend/.env`. The application currently runs an automated in-memory MongoDB instance when `MONGODB_URI` is omitted, allowing immediate zero-configuration local evaluation.
2. **Outbound SMTP Email Gateway**:
   - Automated password reset emails via token dispatch require configuring an SMTP provider (e.g. SendGrid, Resend, or AWS SES). Currently, users can update passwords securely from `/profile`.
3. **Statutory Municipal API Gateway**:
   - Official direct filing to municipal corporations requires authorized API access to ULB grievance gateways or CPGRAMS. Verified procedural links and contact instructions are provided.

---

## 6. Recommended Next Development Tasks
- [ ] Connect production MongoDB Atlas cluster via Render environment variables.
- [ ] Add PDF file generation library (e.g., `jspdf`) if direct client binary download is preferred over `window.print()`.
- [ ] Implement administrative role panel for municipal staff to manage public report resolution workflows.
- [ ] Add automated CI/CD pipeline using GitHub Actions to run `test-suite.js` on pull requests.
