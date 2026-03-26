# FinanceOS — Frontend Dashboard

A modern fintech dashboard built with **React**, **Tailwind CSS**, **Recharts**, and **Axios**.

---

## 🗂 Project Structure

```
finance-dashboard/
├── public/
├── src/
│   ├── api/
│   │   └── axios.js          # Axios instance + all API calls
│   ├── components/
│   │   ├── PageHeader.jsx     # Reusable page title/subtitle
│   │   ├── ProtectedRoute.jsx # Auth guard
│   │   ├── Sidebar.jsx        # Navigation sidebar (desktop + mobile)
│   │   ├── StatCard.jsx       # Dashboard summary cards
│   │   └── TransactionTable.jsx
│   ├── context/
│   │   └── AuthContext.jsx    # JWT auth state (login/logout)
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx      # Charts + summary
│   │   ├── Transactions.jsx   # Add/delete/filter transactions
│   │   ├── LoanPredict.jsx    # ML prediction form
│   │   └── Profile.jsx
│   ├── App.jsx                # Router
│   ├── main.jsx
│   └── index.css              # Tailwind + custom styles
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
cd finance-dashboard
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and set your FastAPI backend URL:

```env
VITE_API_URL=http://localhost:8000
```

### 3. Start the dev server

```bash
npm run dev
```

The app will be available at **http://localhost:3000**

### 4. Build for production

```bash
npm run build
```

---

## 🔌 Backend API Contract

Your FastAPI backend should expose these endpoints:

| Method | Endpoint | Body / Notes |
|--------|----------|-------------|
| POST | `/login` | `{ email, password }` → returns `{ token, user }` |
| POST | `/register` | `{ name, email, password }` → creates user |
| GET | `/transactions` | Returns `{ transactions: [...] }` or `[...]` |
| POST | `/add-transaction` | `{ description, category, amount, date, type }` |
| DELETE | `/transaction/{id}` | Deletes by ID |
| POST | `/loan-predict` | `{ age, income, credit_score, loan_amount, employment_type }` → `{ prediction, confidence }` |

### Transaction object shape

```json
{
  "id": 1,
  "description": "Grocery shopping",
  "category": "Food",
  "amount": -4200,
  "date": "2025-03-05",
  "type": "expense"
}
```

### Loan prediction response

```json
{
  "prediction": "approved",   // or "high_risk"
  "confidence": 87            // optional percentage
}
```

> **Note:** The dashboard includes demo data fallback — if your API is not running or returns empty data, you'll still see charts and transactions for development.

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary bg | `#080d14` |
| Card bg | `#0e1520` |
| Brand (teal) | `#00d4aa` |
| Accent blue | `#4f8ef7` |
| Accent red | `#ff5252` |
| Display font | Sora |
| Body font | Plus Jakarta Sans |
| Mono font | DM Mono |

---

## 📱 Responsive Design

- **Desktop**: Persistent sidebar, multi-column grid layouts
- **Mobile**: Hidden sidebar with hamburger menu drawer, stacked layouts

---

## 🧩 Adding Features

To add a new page:

1. Create `src/pages/YourPage.jsx`
2. Add a route in `src/App.jsx`
3. Add a nav item in `src/components/Sidebar.jsx`
4. Add API calls in `src/api/axios.js`
