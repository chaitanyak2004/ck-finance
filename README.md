# CK Finance – NBFC Web Portal

## 🏦 Project Overview
Full-stack web portal for **CK Finance** — a Non-Banking Financial Company built with Node.js + Express backend and vanilla HTML/CSS/JS frontend.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js LTS](https://nodejs.org/) (v18 or higher)

### Run the App
```bash
# Option 1: Double-click start.bat (Windows)
start.bat

# Option 2: Manual
cd backend
npm install
node server.js
```

Open browser at: **http://localhost:3000**

---

## 🔐 Login Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| Customer | `customer1` | `cust123` |
| Customer | `customer2` | `cust456` |

---

## 📁 Project Structure
```
ck-finance/
├── backend/
│   ├── server.js              # Express server (port 3000)
│   ├── routes/
│   │   ├── auth.js            # Login / Register
│   │   ├── admin.js           # Admin APIs
│   │   └── customer.js        # Customer APIs
│   ├── middleware/
│   │   └── auth.js            # JWT authentication
│   ├── data/
│   │   ├── users.json         # User data
│   │   └── loans.json         # Loan application data
│   └── package.json
├── frontend/
│   ├── index.html             # 🏠 Home page
│   ├── about.html             # ℹ️ About Us
│   ├── products.html          # 💼 Products
│   ├── calculator.html        # 🧮 EMI Calculator
│   ├── investor.html          # 📊 Investor Relations
│   ├── contact.html           # 📞 Contact Us
│   ├── login.html             # 🔑 Login (Admin + Customer)
│   ├── admin/
│   │   ├── dashboard.html     # 📈 Pie + Bar charts, KPIs
│   │   ├── loans.html         # ✅ Loan Approve/Reject
│   │   └── credit.html        # 🎯 Credit Score Analysis
│   ├── customer/
│   │   ├── dashboard.html     # 👤 Customer home
│   │   ├── apply-loan.html    # 📝 Multi-step loan application
│   │   ├── emi-calc.html      # 🧮 EMI calculator + amortization
│   │   └── account.html       # 🏦 Savings & FD management
│   ├── css/
│   │   ├── main.css           # Global dark theme styles
│   │   └── dashboard.css      # Dashboard/sidebar styles
│   └── js/
│       ├── main.js            # Public page JS
│       └── auth.js            # JWT auth helpers
├── start.bat                  # Windows launcher
└── README.md
```

---

## 🎨 Features

### Public Pages
- **Home** – Hero, stats counter, products preview, testimonials
- **About Us** – Company story, leadership team, core values
- **Products** – All loan types + FD rates table
- **EMI Calculator** – Sliders, pie chart, amortization schedule
- **Investor Relations** – Financial charts, annual reports, board of directors
- **Contact Us** – Form, office locations, FAQ

### Admin Portal (`/admin/`)
- **Dashboard** – Pie chart (loan status), Bar chart (monthly), Line/Doughnut charts, KPI cards
- **Loan Management** – Filter, search, approve/reject with modal
- **Credit Analysis** – Score visualization, risk categorization

### Customer Portal (`/customer/`)
- **Dashboard** – Profile overview, loan status, quick actions
- **Apply for Loan** – 4-step wizard with EMI preview
- **EMI Calculator** – Sliders with amortization table and chart
- **Account & FD** – Savings deposit, FD opening with maturity calculator

---

## 🛠️ Tech Stack
- **Backend**: Node.js + Express 4.x
- **Auth**: JWT tokens (jsonwebtoken)
- **Storage**: JSON files (no database needed)
- **Frontend**: Vanilla HTML5 + CSS3 + JavaScript
- **Charts**: Chart.js (CDN)
- **Icons**: Font Awesome 6.5 (CDN)
- **Fonts**: Google Fonts (Inter + Outfit)

---

## 🌐 Deployment
The app serves on `http://localhost:3000`. To change port:
```js
// backend/server.js
const PORT = 3000; // change this
```

For production deployment (Vercel, Railway, Render):
1. Set `NODE_ENV=production`
2. Use the `/backend` folder as root
3. Frontend is served as static files from `/frontend`
