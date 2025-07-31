# REM Waste - QA Automation Demo

This is a demo full-stack app (React + Node.js) with automated UI and API tests for evaluation purposes.

## Tech Stack

- Frontend: React (Vite)
- Backend: Node.js + Express
- UI Tests: Playwright
- API Tests: Supertest + Jest

## Setup Instructions (Takes ~1-2 min)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/rem-waste-qa.git
cd rem-waste-qa
```

### 2. Install dependencies (backend & frontend)

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Start the backend server

```bash
cd backend
node server.js
```

### 4. Start the frontend app

```bash
cd ../frontend
npm run dev
```

### 5. Run UI Tests (Playwright)

```bash
npx playwright test
```

### 6. Run API Tests (Supertest)

```bash
npx jest
```

## Default Credentials

```txt
Email: test@example.com
Password: 123456
```