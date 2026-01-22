# Hotel Management System (HMS) SaaS - Technical Documentation

## 1. Project Overview
This project is a modern, cloud-native Hotel Management System (HMS) designed as a SaaS platform. It enables organizations to manage multiple hotels, staff, bookings, and finances through a centralized dashboard.

The system is built using a **Monorepo** architecture powered by **Turborepo**, ensuring efficient build pipelines and code sharing between the backend API and frontend web application.

## 2. Technology Stack

### Frontend Application (`apps/web`)
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Server Components)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, [Shadcn/UI](https://ui.shadcn.com/) (Component Library)
- **State Management**: React Hooks, Server Actions
- **Data Visualization**: Recharts (for Analytics)
- **Icons**: Lucide React

### Backend API (`apps/api`)
- **Framework**: [NestJS 10](https://nestjs.com/) (Modular Architecture)
- **Language**: TypeScript
- **Database ORM**: [Prisma](https://www.prisma.io/)
- **Database**: PostgreSQL (Relational Data)
- **Authentication**: Passport.js (JWT strategy with Access/Refresh tokens)
- **Validation**: class-validator, class-transformer

### Infrastructure & Tools
- **Package Manager**: npm / turborepo
- **Containerization**: Docker & Docker Compose
- **Linting/Formatting**: ESLint, Prettier

## 3. High-Level Architecture

```mermaid
graph TD
    User[User / Client] -->|HTTPS| WebApp[Next.js Frontend]
    WebApp -->|REST API / JSON| API[NestJS Backend API]
    API -->|Prisma ORM| DB[(PostgreSQL Database)]
    API -->|Logs| Logger[Audit System]
    
    subgraph "Backend Services"
        Auth[Auth Module]
        Booking[Booking Module]
        Staff[Staff Module]
        Reporting[Reporting Module]
    end
    
    API --- Auth
    API --- Booking
    API --- Staff
    API --- Reporting
```

## 4. Database Schema (Key Models)

The database, managed by Prisma, features a multi-tenant design rooted in the `Organization` model.

- **Organization**: Top-level tenant (e.g., "Hilton Group").
- **Hotel**: Properties belonging to an organization.
- **User**: System users (Staff, Admins) linked to Org or Hotel.
- **Role**: RBAC roles (Super Admin, Org Admin, Staff) with specific permissions.
- **Room/RoomType**: Inventory definitions.
- **Booking**: Central reservation record.
- **AuditLog**: Tracks critical system actions for security.

## 5. Setup & Installation Guide

### Prerequisites
- Node.js (v18+)
- PostgreSQL (Local or Docker)
- npm (v9+)

### Step 1: Clone & Install
```bash
git clone <repository-url>
cd HotelBookingSystem
npm install
```

### Step 2: Environment Configuration
Create a `.env` file in `apps/api/` based on the example below:
```env
# apps/api/.env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/hotel_db?schema=public"
JWT_SECRET="super-secret-key"
JWT_REFRESH_SECRET="super-refresh-secret"
FRONTEND_URL="http://localhost:3000"
```

### Step 3: Database Setup
Run migrations to push the schema to your local database:
```bash
# From root directory
npx prisma migrate dev --name init --schema=apps/api/prisma/schema.prisma
npx prisma generate --schema=apps/api/prisma/schema.prisma
```

### Step 4: Run the Application
Start both the API and Web Client concurrently:
```bash
npm run dev
# OR manually:
# cd apps/api && npm run start:dev
# cd apps/web && npm run dev
```

The application will be available at:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:3001`

## 6. Directory Structure

```
├── apps/
│   ├── api/                 # NestJS Backend
│   │   ├── src/
│   │   │    ├── auth/       # Authentication & Guards
│   │   │    ├── bookings/   # Booking Logic
│   │   │    ├── payments/   # Invoicing & GST
│   │   │    ├── reports/    # Analytics
│   │   │    └── ...
│   │   └── prisma/          # Schema & Migrations
│   │
│   └── web/                 # Next.js Frontend
│       ├── src/
│       │    ├── app/        # App Router Pages
│       │    ├── components/ # Reusable UI Components
│       │    ├── lib/        # API Clients & Utils
│       │    └── config/     # Nav & Site Config
│
├── packages/                # Shared packages (if any)
└── package.json             # Root dependencies
```

## 7. API Overview (Key Endpoints)

| Module | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| **Auth** | POST | `/auth/login` | User login, returns JWT. |
| **Auth** | POST | `/auth/register` | Register new organization. |
| **Bookings**| POST | `/bookings` | Create a new reservation. |
| **Bookings**| GET | `/bookings` | List bookings (filterable). |
| **Reports** | GET | `/reports/revenue` | Get daily revenue stats. |
| **Audit** | GET | `/audit` | View system logs (Admin only). |
