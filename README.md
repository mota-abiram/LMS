# Digital Mojo LMS

A learning management system for onboarding and training Digital Mojo employees. Learners work through video courses and quizzes and earn certificates, and admins manage content and track progress.

## What it does

**Learners**
- Dashboard of courses, organised by department, with search and progress tracking
- YouTube video modules
- Quizzes with passing scores
- Downloadable PDF certificates
- Profile page and dark mode

**Admins**
- Create and edit courses
- Bulk upload courses and quizzes as JSON
- Analytics on completion and quiz performance
- Email notification when a learner passes a module quiz

The Wiki, Directory, Support, Community, Messages and Settings pages are placeholders.

## Tech stack

| Layer | Used |
|---|---|
| Frontend | React 19, TypeScript, Vite 6, React Router 7 |
| Styling | Tailwind CSS (CDN) |
| Backend | Firebase Authentication, Cloud Firestore, Firebase Storage |
| Certificates | html2canvas, jsPDF |
| Email | Vercel serverless function (`api/notify-completion.ts`) using Resend |
| Hosting | Firebase Hosting or Vercel |

## Project layout

```
pages/        learner and admin screens
components/   layout, sidebar, header, certificate generator
services/     Firestore, storage and seed data
api/          completion email function
```

## Running locally

```sh
npm install
npm run dev       # http://localhost:3000
npm run build     # production build to dist/
npm run preview
```

Put your Firebase project settings in `firebaseConfig.ts` and enable Authentication, Firestore and Storage.

The completion email needs `RESEND_API_KEY` set on the server, and runs on Vercel. Never commit keys or account passwords.

## More documentation

- [WALKTHROUGH.md](WALKTHROUGH.md)
