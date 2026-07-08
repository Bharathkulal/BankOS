# 🏦 BankOS – Enterprise Banking Management System

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/yourusername/BankOS)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D%2018.0.0-blue.svg)](https://nodejs.org)
[![React Version](https://img.shields.io/badge/react-%5E18.2.0-blue.svg)](https://react.dev)
[![PostgreSQL](https://img.shields.io/badge/database-PostgreSQL-blue.svg)](https://www.postgresql.org)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-violet.svg)](https://github.com/yourusername/BankOS/pulls)

**BankOS** is a state-of-the-art enterprise-grade digital banking platform designed for educational and portfolio presentation. It simulates complete real-world retail and corporate banking workflows, ranging from secure customer operations to administrative audit logging and multi-tier management reporting.

> **Secure • Smart • Scalable Banking Platform**

---

## 📖 Table of Contents

- [About the Project](#-about-the-project)
- [Project Vision](#-project-vision)
- [Key Features](#-key-features)
  - [Authentication & Access Control](#authentication--access-control)
  - [Customer Module](#customer-module)
  - [Cards Management](#cards-management)
  - [Loans Department](#loans-department)
  - [Employee Portal](#employee-portal)
  - [Manager Dashboard](#manager-dashboard)
  - [Admin Console](#admin-console)
  - [Reporting System](#reporting-system)
  - [Analytics Suite](#analytics-suite)
- [User Roles & Responsibilities](#-user-roles--responsibilities)
- [Tech Stack](#-tech-stack)
- [Design System](#-design-system)
  - [Color Palette](#color-palette)
  - [Typography](#typography)
- [Project Structure](#-project-structure)
- [Backend Architecture](#-backend-architecture)
- [Database Schema](#-database-schema)
- [API Reference](#-api-reference)
- [Security Architecture](#-security-architecture)
- [Installation & Setup](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [Development Roadmap](#-development-roadmap)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## ℹ️ About the Project

**BankOS** is a simulated enterprise banking platform demonstrating modern full-stack engineering principles. It goes beyond simple transactional queries to provide a production-like representation of financial services. 

Built using a **Clean Layered Architecture**, the codebase separates concerns strictly across routing, controller, service, repository, and data-mapping layers. It models a complex, multi-tenant workspace with role-based dashboard variants, strict security checks, asynchronous notifications, and real-time analytical trends.

---

## 🎯 Project Vision

The vision of BankOS is to bridge the gap between high-level architectural design patterns used by tier-1 banks and accessible, open-source educational software. It implements real-world security standards (JWT refresh cycles, password hashing, and rate limiting) and complex database constraints while remaining completely safe, isolated, and self-contained for developer onboarding, academic research, and engineering portfolios.

---

## ✨ Key Features

### Authentication & Access Control
- **Secure Authentication**: End-to-end encrypted registration and login flows.
- **Forgot & Reset Password**: Secure token-based password recovery mechanism via email.
- **Token Infrastructure**: Short-lived JSON Web Tokens (JWT) coupled with secure, HttpOnly refresh tokens.
- **Role-Based Access Control (RBAC)**: Strict server-side route guards enforcing permissions across Customer, Employee, Manager, and Admin roles.
- **Verification Systems**: Dual verification system utilizing both Email Verification links and One-Time Passwords (OTP).

### Customer Module
- **Consolidated Dashboard**: Visual overview of balances, recent transactions, active cards, and quick transfer options.
- **Flexible Accounts**: Capabilities to dynamically open and manage Savings and Current accounts.
- **Financial Operations**: Simulated deposits, withdrawals, and domestic fund transfers.
- **Beneficiary Management**: Secure registry for saved payees with quick-send functionality.
- **Statements**: Filterable transaction history with downloadable PDF and CSV options.
- **Security & Alerts**: Profile management, dynamic security setting toggles, and instant real-time notification alerts.

### Cards Management
- **Issue Cards**: Instantly provision simulated Debit and Credit cards tied to bank accounts.
- **Controls**: Real-time card locking/blocking and immediate freeze controls.
- **Limits Management**: Customize spending thresholds directly from the customer portal.

### Loans Department
- **Diverse Offerings**: Support for Personal, Home, Education, and Vehicle loans.
- **Application Tracking**: Transparent application processing pipeline with statuses (Pending, Approved, Rejected).
- **Repayment Integration**: Built-in schedules showing balance, interest rates, and maturity details.

### Employee Portal
- **KYC & Customer Verification**: Dedicated workspace to review customer registration profiles, verify identity credentials, and approve KYC documents.
- **Account Operations**: Process pending requests for opening checkings/savings accounts.
- **Support System**: Simple internal ticketing queue to handle customer support requests.
- **Transaction Monitoring**: Flag suspicious transfers or velocity threshold breaches.

### Manager Dashboard
- **Employee Management**: Supervise employee performance, assign departments, and track activity.
- **Loan Approvals**: High-value loan authorization panel featuring deep risk indicators.
- **Reports & Analytics**: High-level consolidated reports assessing branch liquidity and volume.

### Admin Console
- **Centralized Command Center**: System performance stats, active session metrics, and quick action panels.
- **Full User Directory**: Manage user roles, toggle account statuses (active, suspended), and update profile data.
- **Infrastructure Auditing**: Review complete system-wide audit logs detailing IP addresses, timestamps, and database operations.
- **Branch Management**: Register and configure physical and digital bank branches.
- **System Configurations**: Manage global variables such as default interest rates, transaction fees, and maintenance limits.

### Reporting System
- **PDF Statements**: Generates print-ready ledger reports containing corporate branding.
- **CSV Export**: Dynamic table exports facilitating financial record-keeping.
- **Automated Summary Reports**: High-precision monthly breakdown files summarizing all interest earned, fees paid, and volume transacted.

### Analytics Suite
- **Balance Dynamics**: Historical balance line graphs representing net worth fluctuations.
- **Cash Flow Analytics**: Comparative bar graphs displaying monthly deposit vs. withdrawal ratios.
- **Categorical Breakdown**: Visual distribution charts highlighting primary expenditure categories.

---

## 👥 User Roles & Responsibilities

| Role | Target Portal | Core Responsibilities | Access Level |
| :--- | :--- | :--- | :--- |
| **Customer** | Client Portal | Manage personal accounts, make transfers, request loans, view cards, update profile. | Read/Write (Self Only) |
| **Employee** | Staff Portal | Process KYC validations, verify client documents, approve accounts, monitor transactions. | Read/Write (Assigned Clients) |
| **Branch Manager** | Management Hub | Oversee employee assignments, approve high-value loans, review branch financial performance. | Read/Write (Branch-wide) |
| **Admin** | System Console | Manage global configurations, review system-wide audit trails, control branches, adjust permissions. | Superuser (System-wide) |

---

## 🛠️ Tech Stack

| Domain | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Core** | React (v18.2+) | Modern component-based web user interfaces. |
| **Build & Tooling** | Vite | Ultra-fast local dev environments and optimized build configurations. |
| **Styling** | Tailwind CSS | Utility-first styling enabling cohesive responsive design systems. |
| **Animations** | Framer Motion | Fluid micro-interactions, layout transitions, and page load animations. |
| **Routing** | React Router Dom (v6) | Declarative client-side routing with nested layout systems. |
| **HTTP client** | Axios | Modular client instance configured with request interceptors for token refreshes. |
| **Backend Runtime** | Node.js | Fast, asynchronous event-driven JavaScript backend execution environment. |
| **Server Framework**| Express.js | Lightweight and robust middleware-driven routing and REST API construction. |
| **ORM** | Prisma ORM | Type-safe database queries, schema migrations, and relational modeling. |
| **Database Engine** | PostgreSQL | Relational database management system for ACID-compliant transactional consistency. |
| **Security** | JWT & bcrypt | Secured session transport tokens and state-of-the-art password hashing. |
| **Validation** | Zod | Runtime type check schemas validating both client payloads and server responses. |
| **Data Visuals** | Recharts | Composable interactive charts rendering modern analytics. |
| **Email Gateway** | Nodemailer | SMTP client engine generating system notifications and transactional emails. |
| **Documentation** | Swagger / OpenAPI | Standardized API schemas and interactive sandbox testing endpoints. |
| **Hosting & Cloud** | Vercel, Render, Neon | Seamless CDN hosting, server execution environments, and cloud database instances. |

---

## 🎨 Design System

### Color Palette

BankOS features a modern, high-contrast, premium aesthetic combining deep slate sidebars with soft background tones and highly legible brand highlights.

| Token | Variable | HEX Code | Preview | Application |
| :--- | :--- | :--- | :--- | :--- |
| **Primary** | `--color-primary` | `#2563EB` | <img src="https://via.placeholder.com/15/2563EB/000000?text=+" width="15" height="15" /> | Main brand color, CTA buttons, active state highlights |
| **Secondary** | `--color-secondary` | `#3B82F6` | <img src="https://via.placeholder.com/15/3B82F6/000000?text=+" width="15" height="15" /> | Selection states, subtle links, structural graphics |
| **Success** | `--color-success` | `#10B981` | <img src="https://via.placeholder.com/15/10B981/000000?text=+" width="15" height="15" /> | Positive balances, deposits, completed transaction badges |
| **Danger** | `--color-danger` | `#EF4444` | <img src="https://via.placeholder.com/15/EF4444/000000?text=+" width="15" height="15" /> | Account freezing, errors, withdrawals, deletion actions |
| **Warning** | `--color-warning` | `#F59E0B` | <img src="https://via.placeholder.com/15/F59E0B/000000?text=+" width="15" height="15" /> | Pending statuses, system alerts, secondary checks |
| **Background**| `--color-bg` | `#F8FAFC` | <img src="https://via.placeholder.com/15/F8FAFC/000000?text=+" width="15" height="15" /> | Primary portal background providing high legibility |
| **Sidebar** | `--color-sidebar` | `#111827` | <img src="https://via.placeholder.com/15/111827/000000?text=+" width="15" height="15" /> | Navigation panels offering a high contrast enterprise feel |
| **Card** | `--color-card` | `#FFFFFF` | <img src="https://via.placeholder.com/15/FFFFFF/000000?text=+" width="15" height="15" /> | Base component card element containing soft shadows |
| **Border** | `--color-border` | `#E2E8F0` | <img src="https://via.placeholder.com/15/E2E8F0/000000?text=+" width="15" height="15" /> | Clean division lines separating content frames |

### Typography

- **Headings**: `Poppins`, sans-serif (Bold, clean, geometric hierarchy for screen headings and cards)
- **Body Text**: `Inter`, sans-serif (Highly readable, neutral design system standard optimized for user interfaces)
- **Numerical Data**: `JetBrains Mono`, monospace (Fixed width structure preventing horizontal shifting in financial ledgers)

---

## 📂 Project Structure

```text
BankOS/
├── client/                 # Single Page Application frontend built with React
│   ├── public/             # Static static assets and icons
│   └── src/
│       ├── assets/         # Visual elements and styles
│       ├── components/     # Reusable layout and dashboard components
│       ├── context/        # React Context objects managing global authentication
│       ├── hooks/          # Custom hooks handling token and state management
│       ├── pages/          # Complete page components for each portal tier
│       ├── services/       # Modular API client calls utilizing Axios
│       └── utils/          # Formatting helpers, schema validations
├── server/                 # REST API Node.js backend
│   └── src/
│       ├── config/         # System settings, databases, and logger setups
│       ├── controllers/    # API handlers processing requests and calling services
│       ├── middlewares/    # Custom route auth, RBAC, and validation middlewares
│       ├── repositories/   # Data-layer abstraction interfacing with database
│       ├── routes/         # Express endpoint definitions
│       ├── services/       # Core business logic algorithms
│       └── utils/          # Security, helpers, mailers
├── database/               # Database management files
│   ├── prisma/             # Schema definitions, seeders, and migration scripts
│   └── migrations/         # PostgreSQL database structure changes
├── docs/                   # System manuals, setup guides, and Swagger schemas
├── assets/                 # Shared repository assets, diagrams, logos
├── docker/                 # Production and local orchestration compose scripts
├── .github/                # CI/CD Workflows, issue templates, PR targets
└── README.md               # Repository landing documentation
```

---

## 🏗️ Backend Architecture

The backend implements a highly decoupled **Layered Pattern** ensuring that data processing flows strictly down to the database and back up without cross-contamination.

```mermaid
graph TD
    Client[Client Browser / Axios] -->|HTTP Request| Route[Routes Layer]
    Route -->|Route Matching / Middleware| Middleware{Middleware Guards}
    Middleware -->|JWT & Input validation| Controller[Controllers Layer]
    Middleware -->|Failed Checks| Reject[HTTP 401/400/403 Response]
    Controller -->|Unpacks Payload| Service[Services Layer]
    Service -->|Executes Business Logic| Repository[Repositories Layer]
    Repository -->|Performs DB operations| Prisma[Prisma ORM]
    Prisma -->|Executes SQL Query| DB[(PostgreSQL)]
    DB -->|Returns Records| Prisma
    Prisma -->|Instantiates Entities| Repository
    Repository -->|Abstracts Models| Service
    Service -->|Compiles Data Models| Controller
    Controller -->|Transforms & Sends JSON| Client
```

---

## 🗄️ Database Schema

The system uses a highly normalized PostgreSQL database. Relations and schemas are configured using the Prisma schema builder.

- **Users**: High-level system credentials (email, hashed password, activation states) mapped to system identities.
- **Roles**: System roles catalog defining capabilities mapping users to permissions.
- **Customers**: Contains demographic customer profiles (addresses, birth dates, KYC status) mapped to a User record.
- **Employees**: Workplace catalog containing employment ID numbers, hire dates, and branch associations.
- **Branches**: Geographic/physical coordinates and routing numbers specifying specific operating nodes.
- **Accounts**: Banking ledger tracking checking/savings configurations, account balances, routing codes, and active statuses.
- **Transactions**: Core transactional logs registering transfer IDs, amounts, sender/recipient routing, fees, and types (deposit, withdraw, transfer).
- **Beneficiaries**: User-saved payment registry keeping routing details of external accounts.
- **Cards**: Physical/virtual card entities displaying card numbers (masked), spending limits, PIN hashes, and block statuses.
- **Loans**: Credit records detailing loan amounts, interest rates, durations, status codes, and remaining balances.
- **Notifications**: System-wide notifications alerts pushed to customer dashboard queues.
- **AuditLogs**: Immutable logs recording administrative tasks, IP entries, modifying routes, and payloads.
- **OTPs**: Temporary time-sensitive keys validation storage.
- **Sessions**: Secure logging maintaining active OAuth/Refresh tokens matched to client fingerprints.
- **Reports**: Cache of monthly statement reports generated for branches and customers.

---

## 🔌 API Reference

Complete documentation is available at `/docs/api/swagger.json` and interactive endpoints can be loaded from `/api-docs`.

### Authentication Endpoints

```http
POST /api/v1/auth/login
```
- **Body**: `{ "email": "user@example.com", "password": "SecurePassword123" }`
- **Response (200 OK)**: Returns short-lived access JWT token and sets refresh token in `HttpOnly` cookie.

```http
POST /api/v1/auth/register
```
- **Body**: `{ "email": "user@example.com", "password": "SecurePassword123", "firstName": "John", "lastName": "Doe" }`
- **Response (201 Created)**: Returns verification link token and system notification payload.

### Banking Endpoints

```http
GET /api/v1/accounts
```
- **Headers**: `Authorization: Bearer <JWT_TOKEN>`
- **Response (200 OK)**: Returns array containing checking and savings details of authenticated user.

```http
POST /api/v1/accounts/open
```
- **Body**: `{ "accountType": "SAVINGS", "initialDeposit": 500.00 }`
- **Response (201 Created)**: Creates new banking account, returning unique routing numbers.

### Transaction Endpoints

```http
POST /api/v1/transactions/deposit
```
- **Body**: `{ "accountId": "ACC-ID-102", "amount": 250.00 }`
- **Response (200 OK)**: Process deposits directly and increases ledger balance.

```http
POST /api/v1/transactions/withdraw
```
- **Body**: `{ "accountId": "ACC-ID-102", "amount": 100.00 }`
- **Response (200 OK)**: Verifies funds, checks limits, processes withdrawal, and returns remaining ledger.

```http
POST /api/v1/transactions/transfer
```
- **Body**: `{ "sourceAccountId": "ACC-ID-102", "targetAccountNumber": "9876543210", "amount": 150.00 }`
- **Response (200 OK)**: Executes transaction internally within database transactional boundary ensuring ACID compliance.

### Reporting & Admin Endpoints

```http
GET /api/v1/reports/monthly?month=2026-07&format=pdf
```
- **Response (200 OK)**: Standard PDF binary stream containing the transactions for the requested month.

```http
GET /api/v1/admin/dashboard
```
- **Response (200 OK)**: High-level overview metrics showing total users, transacted volume, and current server metrics.

---

## 🔒 Security Architecture

BankOS is architected with a multi-layered security defense design to safeguard financial operations:

- **Authentication Protocol**: Access tokens are short-lived. Session renewals are processed via secure `HttpOnly`, `SameSite=Strict`, and `Secure` cookies protecting against Cross-Site Scripting (XSS) actions.
- **Cryptographic Protections**: Passwords undergo one-way cryptographic encryption utilizing `bcrypt` configured with a salt factor of 12.
- **Access Limits (RBAC)**: Server-side validation guards intercept endpoints validating caller roles directly from database records.
- **Network Headers Security**: Integrated with `Helmet` middleware enforcing CSP headers, disabling DNS prefetch, and blocking iframe rendering.
- **Cross-Origin Sharing (CORS)**: Access is strictly locked to trusted application domains via runtime validation white-lists.
- **Traffic Throttling**: API endpoints deploy rate limiters restricting clients to 100 requests per 15 minutes window.
- **Data Validation**: Strict input sanitization using `Zod` schemas preventing SQL Injection vectors and XSS injections.
- **Administrative Auditing**: Critical operations generate immutable database records detailing the action, timestamp, status, modifier ID, and network footprint.

---

## 🚀 Installation & Setup

Follow these detailed steps to run BankOS locally on your environment:

### Prerequisites
- Node.js (v18.0.0 or higher)
- PostgreSQL (v14 or higher)
- Git command line interface

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/BankOS.git
cd BankOS
```

### Step 2: Configure the Environment Variables
Before running the installer, duplicate the example configuration file and fill in your connection variables.
```bash
# In the project root directory
cp server/.env.example server/.env
```
*(Configure the database and SMTP variables inside the `server/.env` file as detailed in the Environment Variables section)*

### Step 3: Install Frontend Dependencies
```bash
cd client
npm install
```

### Step 4: Install Backend Dependencies
```bash
cd ../server
npm install
```

### Step 5: Run Database Migrations
Generate tables structure, indices, and constraints on your local database instance:
```bash
# Verify PostgreSQL server is running
npx prisma migrate dev --name init
```

### Step 6: Run Seed Script
Initialize the database with default security roles, branches, and sample administrative accounts:
```bash
npx prisma db seed
```

### Step 7: Launch the Server
```bash
# From the server directory
npm run dev
```
The backend server will spin up on `http://localhost:5000`.

### Step 8: Launch the Frontend
Open a new terminal window:
```bash
cd client
npm run dev
```
The client single-page application will be running on `http://localhost:5173`.

---

## ⚙️ Environment Variables

The backend application looks for a `.env` file in the `/server` directory containing the following variables:

```env
# Database Connections
DATABASE_URL="postgresql://db_user:db_password@localhost:5432/bankos_db?schema=public"

# Authentication Secrets
JWT_SECRET="generate-a-secure-32-byte-secret-key-here"
JWT_REFRESH_SECRET="generate-another-secure-32-byte-secret-key-here"

# Server Configuration
PORT=5000
CLIENT_URL="http://localhost:5173"

# Cache Store Configuration
REDIS_URL="redis://localhost:6379"

# Notification Gateway (SMTP Configuration)
SMTP_HOST="smtp.mailtrap.io"
SMTP_PORT=2525
SMTP_USER="your-smtp-username"
SMTP_PASS="your-smtp-password"
```

> [!NOTE]
> Ensure that your PostgreSQL user has correct `CREATE`, `DROP`, and `ALTER` privileges to execute Prisma migrations successfully.

---

## 📅 Development Roadmap

```mermaid
gantt
    title BankOS Implementation Phases
    dateFormat  YYYY-MM-DD
    section Phase 1: Foundation
    Planning & Architecture Setup :active, p1, 2026-07-01, 7d
    Database Modelling & Migrations :p2, after p1, 5d
    section Phase 2: Security & Routing
    Authentication & RBAC Setup :p3, after p2, 6d
    Backend APIs & Controller Layer :p4, after p3, 8d
    section Phase 3: Core Features
    Landing Page & Navigation :p5, after p4, 5d
    Customer Portal & Transactions :p6, after p5, 10d
    Cards & Loan Management Modules :p7, after p6, 8d
    section Phase 4: Management & Verification
    Employee & KYC Validation Portals :p8, after p7, 7d
    Manager & Admin Console Panels :p9, after p8, 8d
    section Phase 5: Operations & Analytics
    Reporting Engine PDF/CSV Exports :p10, after p9, 5d
    Visual Analytics & Charts integration :p11, after p10, 5d
    section Phase 6: Release
    Security Review & Rate Limiting :p12, after p11, 4d
    Production Deployment & CI/CD Setup :p13, after p12, 5d
```

---

## 🔮 Future Enhancements

We plan to expand the BankOS framework with the following features:

- **AI Spending Insights**: Automatic categorical tagging of transfers leveraging machine learning classifiers to detail customer expenditure behavior.
- **Real-Time Fraud Prevention**: Security layer utilizing risk velocity parameters flagging suspicious transactional patterns instantly.
- **QR Code Payments**: Integrated scanning mechanism producing and reading standard QR code keys.
- **Personal Budget Planner**: Dynamic client tools allowing users to set target monthly expenditure thresholds on card accounts.
- **Voice Banking System**: Interactive accessibility voice triggers executing simple transfers or balance requests.
- **Dark Mode Option**: Switchable client styles supporting standard Tailwind-driven theme controls.
- **Multi-language Support**: Multi-lingual interface supporting dynamic internationalization (i18n).
- **Progressive Web App (PWA)**: Desktop installation and offline ledger reading capabilities.
- **Mobile Native Applications**: Companion apps built using React Native mapping custom APIs.

---

## 🤝 Contributing

We welcome contributions from developers, designers, and documentation writers to make BankOS better.

1. **Fork the Repository**: Create a fork of the project onto your own GitHub account.
2. **Create a Feature Branch**: Maintain local isolation of your enhancements.
   ```bash
   git checkout -b feature/amazing-new-feature
   ```
3. **Commit Your Changes**: Provide clear, descriptive commit messages.
   ```bash
   git commit -m "feat: integrate real-time transaction updates using web-sockets"
   ```
4. **Push to Your Branch**: Push modifications up to your repository.
   ```bash
   git push origin feature/amazing-new-feature
   ```
5. **Open a Pull Request**: Provide a detailed description of the edits, links to corresponding issues, and run checks before request submission.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](file:///d:/BankOS/LICENSE) for more details.

---

## ✍️ Author

**Your Name**  
*Full-Stack Software Engineer*  

- **GitHub**: [@yourusername](https://github.com/yourusername)  
- **LinkedIn**: [Your Profile](https://linkedin.com/in/yourusername)  
- **Portfolio**: [yourwebsite.com](https://yourwebsite.com)  
- **Email**: [your.email@example.com](mailto:your.email@example.com)  

---
*Disclaimer: BankOS is an educational simulation. It does not handle actual fiat currencies, issue valid payment credentials, or connect to any banking networks. Do not submit actual personal financial information.*
