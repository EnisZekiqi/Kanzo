# Kanzo
 
A multi-tenant project management platform, built as a Jira alternative. Companies get their own workspace where owners, admins, and members manage projects and tasks, each with a dashboard that matches their role.
 
## Features
 
- **Workspaces and roles:** role-based access (Owner, Admin, Member) with a separate dashboard for each role
- **Projects and tasks:** project memberships, task assignment, and workspace-level permissions
- **Notifications:** user-specific events with unread tracking and persistent history [add "delivered in real time via Socket.io" if true]
- **Account security:** email OTP verification, short-lived access tokens, and automatic refresh-session handling
- **Validated forms:** React Hook Form with Zod schemas shared in approach with the backend
- **Project deletion flow:** deleted projects stay pending for 7 days before permanent removal [add "with a restore option" if true]
- **Strike system:** members who miss task deadlines receive strikes [describe how strikes are shown in the UI]
## Tech stack
 
React · TypeScript · Vite · TanStack Router · [TanStack Query] · React Hook Form · Zod · Tailwind CSS · [Zustand] · [Socket.io client]
 
## Getting started
 
Requires Node.js [18+] and the [backend](https://github.com/eniszekiqi/[KANZO-BACKEND-REPO]) running locally.
 
```bash
git clone https://github.com/eniszekiqi/[KANZO-FRONTEND-REPO].git
cd [KANZO-FRONTEND-REPO]
npm install
cp .env.example .env
npm run dev
```
 
Environment variables:
 
```env
VITE_API_URL=http://localhost:[BACKEND-PORT]
```
 
## Project structure
 
```
src/
  routes/       # TanStack Router pages
  components/   # Reusable UI
  [features/]   # [adjust to your real folders]
  [lib/]
```
 
## What I learned
 
- Designing role-based UI so each role only sees what it can use
- Handling token refresh without interrupting the user
- Keeping client validation consistent with server validation
## Author
 
Enis Zekiqi · [Portfolio](https://eniszekiqidev.netlify.app/) · [GitHub](https://github.com/eniszekiqi) · enis_zekiqi@hotmail.com
