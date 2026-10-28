# LifeBridge — Contributing & Collaborative AI Workflow

This document establishes the collaboration protocol between **ChatGPT** (code reviewer & prompt architect), **Google Antigravity** (engineering agent & code executor), and the project owner (**`pogulaaashrith67-dotcom`**).

---

## 1. Ten-Step Collaborative Development Workflow

When proposing or implementing changes to LifeBridge, always adhere to this standardized cycle:

1. **Review Latest Code on GitHub**:
   - ChatGPT must review the current state of the repository on GitHub via the GitHub connector before proposing modifications.
   - Do not assume local files match GitHub without verification.

2. **Explain Planned Changes Upfront**:
   - Detail the problem, target files, and proposed architectural adjustments before generating code edits.

3. **Provide Specific Antigravity Prompts**:
   - Craft prompts specifically directed to Antigravity, referencing exact file paths, function names, and behavioral expectations.

4. **Preserve Working Architecture & Functionality**:
   - Never rewrite working modules from scratch.
   - Maintain the existing MERN/TypeScript patterns, Tailwind color hierarchy (deep navy `#001f3f`, teal `#0d9488`), and secure HTTP-only cookie strategy.

5. **Implement Requested Changes**:
   - Antigravity modifies or creates the target files cleanly, maintaining comments and documentation integrity.

6. **Execute Verification Builds & Tests**:
   - Run `cd frontend && npm run build` to verify zero TypeScript/Vite errors.
   - Run `cd backend && npm run build` to verify backend type compilation.
   - Run `npm test` (`node backend/test-suite.js`) to ensure all 25 automated end-to-end tests pass.

7. **Review Diffs for Security & Cleanliness**:
   - Run `git diff` and `git status` to verify no unintended changes, `.env` files, credentials, or build artifacts are staged.

8. **Commit & Push to GitHub**:
   - Use standardized conventional commit messages:
     - `feat: <description>`
     - `fix: <description>`
     - `chore: <description>`
     - `docs: <description>`
   - Push to `origin/main` under `pogulaaashrith67-dotcom`.

9. **Report Summary to Owner**:
   - Provide the commit SHA, modified files list, build/test results, and any manual configuration required.

10. **Synchronize with ChatGPT**:
    - Ensure the pushed commit is visible on GitHub so ChatGPT can read the updated code through its GitHub connector for subsequent review phases.

---

## 2. Security & Credentials Policy

- **Never Commit Secrets**:
  - Real MongoDB connection URIs, JWT secrets, passwords, or personal access tokens must never enter Git history.
  - Always use `.env.example` with generic placeholders (`<username>`, `<password>`).
- **Data Privacy**:
  - Public endpoints (`/api/reports/public`) must strictly sanitize citizen contact details.
  - All private user operations must verify ownership against `req.user._id`.

---

## 3. Local Commands Reference

```bash
# Run both builds
npm run build

# Run automated test suite
npm test

# Start backend dev server
npm run dev:backend

# Start frontend dev server
npm run dev:frontend
```
