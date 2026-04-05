# CreditLine Website Run Guide

This document explains how to run the CreditLine website locally for development and production preview.

## 1. Prerequisites

Install the following first:

- Node.js 18+ (Node.js 20 LTS recommended)
- npm (comes with Node.js)
- Git (optional, if cloning from a repo)

Check versions:

```bash
node -v
npm -v
```

## 2. Install Dependencies

From the project root (same folder as `package.json`):

```bash
npm install
```

## 3. Run Development Server

Start the app in development mode:

```bash
npm run dev
```

Vite will print a local URL, usually:

- http://localhost:5173

Open that URL in your browser.

## 4. Default Login

Use the seeded admin account:

- Email: `admin@creditline.app`
- Password: `password123`

## 5. Build for Production

Create a production build:

```bash
npm run build
```

Output is generated in the `dist/` folder.

## 6. Preview Production Build Locally

After building, run:

```bash
npm run preview
```

Vite will print a local preview URL (often http://localhost:4173).

## 7. Lint the Project

Run ESLint checks:

```bash
npm run lint
```

## 8. Useful Notes

- App data is stored in browser localStorage (users, customers, notifications).
- If you need a clean state, clear site storage in your browser DevTools.
- Password policy for new/updated users requires:
  - Minimum 8 characters
  - At least 1 lowercase letter
  - At least 1 uppercase letter
  - At least 1 number
  - At least 1 special character

## 9. Troubleshooting

If the app does not start:

1. Delete `node_modules` and `package-lock.json`.
2. Run `npm install` again.
3. Re-run `npm run dev`.

If the port is busy:

- Vite usually auto-selects another port and prints the new URL in terminal output.

If login behaves unexpectedly:

- Clear localStorage for the site and reload.

## 10. Git Workflow (Daily Use)

Use these commands from the project root.

### Check current status

```bash
git status
```

### Pull latest changes

```bash
git pull origin main
```

### Create a feature branch (recommended)

```bash
git checkout -b feature/your-change-name
```

### Stage and commit your work

```bash
git add .
git commit -m "Describe your change"
```

### Push your branch

```bash
git push -u origin feature/your-change-name
```

### Push directly to main (if you are working solo)

```bash
git push origin main
```

### View commit history

```bash
git log --oneline --graph --decorate -n 15
```
