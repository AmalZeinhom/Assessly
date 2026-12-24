# Assessly Frontend

Assessly is a responsive assessment platform for learners and administrators. Learners browse diploma tracks, take timed exams, and review results. Administrators manage the diploma and exam catalog, questions, and audit history.

This repository contains the frontend application. It connects to the Assessly backend through its HTTP API.

## Product features

### Learner experience

- Create an account, verify an email address, sign in, and recover a password.
- Browse diploma tracks and view their exams.
- Take timed exams with question-by-question navigation.
- Keep answers in the browser session while an exam is in progress and submit when complete or when time expires.
- Review results, including correct and incorrect answers.
- Update profile details, change a password, and manage email changes.

### Administration

- Manage diplomas and exams, including their descriptions and cover images.
- Search, filter, sort, and paginate catalog records.
- Create and manage exam questions and answers, including bulk question entry and immutable records.
- Review audit history by action, category, and user.
- Use account settings to manage an administrator profile and password.

Administrative capabilities are role-aware. Some actions, including managing immutable records and clearing audit history, are restricted to super administrators.

## Technology

- **Next.js 16** App Router and server rendering
- **React 19** and **TypeScript 5**
- **Tailwind CSS 4** for responsive styling
- **React Hook Form**, **Zod**, and `@hookform/resolvers` for form state and validation
- **Lucide React** for icons and **React Hot Toast** for notifications
- **Radix UI Tooltip** for accessible tooltip primitives
- `next/image` and `next/font` for image and font handling
- **ESLint 9** for linting

## Requirements

- Node.js **20.9 or newer**
- npm
- Access to the Assessly backend API

## Getting started

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Create a `.env.local` file in the project root:

   ```dotenv
   API_URL=http://localhost:5000
   APP_URL=http://localhost:3000
   ```

   Set `API_URL` to the backend's base URL and `APP_URL` to this frontend's origin. Use the appropriate values for your environment, and omit trailing slashes because the application appends API paths to these URLs. Do not commit environment files or credentials.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

The frontend requires a reachable backend for authentication and data-driven screens.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Application areas

The App Router uses route groups to keep role-specific areas organized:

| Area | Routes | Purpose |
| --- | --- | --- |
| Authentication | `/login`, `/register`, `/forgot-password`, `/reset-password`, and verification routes | Account access and recovery |
| Learner dashboard | `/diplomas`, `/diplomas/[diplomaId]/exams`, and exam routes | Browse, take, and review assessments |
| Learner account | `/account/profile`, `/account/change-password` | Profile and password settings |
| Admin dashboard | `/diplomasList`, `/examsList`, `/auditLog` | Catalog, question, and audit management |
| Admin account | `/accountSettings` | Administrator profile and password settings |

## Frontend structure

```text
src/
  app/          App Router pages, layouts, loading/404 UI, and route handlers
  components/   Shared layout, form controls, and UI primitives
  features/     Domain-specific screens, forms, API clients, and actions
  styles/       Design tokens
```

Feature code is grouped by domain—authentication, users, diplomas, exams, questions, submissions, audit logs, and administration. Shared navigation and UI components live under `src/components`.

## Backend integration

Server-side API clients and actions use `API_URL` as the backend origin. Authentication uses the `accessToken` cookie when making authorized requests. The forgot-password flow uses `APP_URL` to construct the password-reset redirect sent to the backend.

Next.js route handlers under `src/app/api` provide frontend endpoints where needed, including diploma loading and exam submission forwarding.

## Responsive design

The interface adapts across mobile, tablet, and desktop widths. Dashboard navigation becomes a compact mobile bar, account navigation becomes a horizontal tab row on narrow screens, forms stack where space is limited, and wide data tables remain usable through contained horizontal scrolling.
