# Budget Buddy

Monorepo containing a Node.js/Express backend and a React client.

## Structure

```
BudgetBuddy/
├─ backend/
│  ├─ package.json
│  ├─ server.js
│  ├─ .env.example
│  └─ README.md
├─ client/
│  ├─ package.json
│  ├─ public/index.html
│  ├─ src/index.js
│  └─ README.md
└─ README.md
```

## Getting Started

From repo root:

### Backend

```bash
cd backend
npm install express mongoose cors dotenv nodemon
npm run dev
```

Environment variables: copy `.env.example` to `.env` and update values.

### Client

If using the placeholder setup provided here:

```bash
cd client
npm install
npm start
```

Alternatively, you can initialize with Create React App:

```bash
cd client
npx create-react-app .
```

Then adjust scripts as needed.


