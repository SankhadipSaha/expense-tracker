# MERN Expense Tracker

A full-stack expense/income tracker built with MongoDB, Express, React, and Node.js (MERN). Includes JWT authentication, so each user only sees their own transactions.

## Project Structure

```
mern-expense-tracker/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── expenseController.js
│   │   └── incomeController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── UserModel.js
│   │   ├── ExpenseModel.js
│   │   └── IncomeModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── transactions.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navigation/Navigation.js
    │   │   └── Form/{TransactionForm.js, TransactionItem.js}
    │   ├── context/globalContext.js
    │   ├── pages/{Login,Register,Dashboard,Income,Expenses}.js
    │   ├── styles/index.css
    │   ├── App.js
    │   └── index.js
    └── package.json
```

## Prerequisites

- Node.js v18+
- A MongoDB database (local install, or a free cluster on MongoDB Atlas)

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and set:

```
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
PORT=5000
JWT_SECRET=some_long_random_string
JWT_EXPIRES_IN=7d
```

Start the server:

```bash
npm run dev      # with nodemon, auto-restarts on changes
# or
npm start
```

The API will run at `http://localhost:5000`.

## Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm start
```

The app will open at `http://localhost:3000` and talk to the backend at `http://localhost:5000/api/v1`.

## How It Works

1. **Register/Login** — create an account or log in. A JWT is stored in `localStorage` and attached to every API request.
2. **Dashboard** — shows total balance, total income, total expense, and your 5 most recent transactions.
3. **Incomes / Expenses pages** — add a new record via the form (title, amount, date, category, optional description) and see/delete existing records in a list.
4. All data is scoped to the logged-in user — the backend checks `req.user.id` on every query so users can't see or delete each other's data.

## API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | No | Create a new user, returns JWT |
| POST | `/api/v1/auth/login` | No | Log in, returns JWT |
| GET | `/api/v1/auth/me` | Yes | Get current user |
| POST | `/api/v1/add-income` | Yes | Add an income record |
| GET | `/api/v1/get-incomes` | Yes | Get all incomes for the user |
| DELETE | `/api/v1/delete-income/:id` | Yes | Delete an income record |
| POST | `/api/v1/add-expense` | Yes | Add an expense record |
| GET | `/api/v1/get-expenses` | Yes | Get all expenses for the user |
| DELETE | `/api/v1/delete-expense/:id` | Yes | Delete an expense record |

Send the JWT as `Authorization: Bearer <token>` on all authenticated routes.

## Notes on Changes From the Original Tutorial Code

This project fleshes out the tutorial snippets into a working app:
- Added `UserModel.js`, `authController.js`, and `authRoutes.js` — the original code referenced `req.user.id` and a `protect` middleware but didn't include the auth system itself.
- Added ownership checks on delete routes so a user can only delete their *own* income/expense (the original `deleteExpense` deleted by ID with no owner check).
- Fixed a couple of small bugs in the original `expenseController.js` (an `amount` type check that could never be true, and a `maxLength` validator on a `Number` field, which Mongoose ignores).
- Built out the missing frontend: `Login`, `Register`, `Dashboard`, `Income`, `Expenses` pages, a `Navigation` component, reusable `TransactionForm`/`TransactionItem` components, and CSS styling.
- Added protected routing on the frontend so logged-out users are redirected to `/login`.
