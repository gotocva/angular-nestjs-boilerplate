# Desk API

Backend API for **Desk** - An Internal HRMS & Work Management Platform.

Built with **NestJS**, **MongoDB**, and **TypeScript**.

---

## Tech Stack

| Technology | Version |
|------------|---------|
| NestJS | 11.x |
| MongoDB (Mongoose) | 9.x |
| Node.js | 18+ |
| TypeScript | 5.7 |

---

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Start development server
npm run start:dev
```

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run start` | Start production server |
| `npm run start:dev` | Start development server (watch mode) |
| `npm run start:debug` | Start with debugger |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run end-to-end tests |

---

## Environment Variables

See `.env.example` for all required configuration:

```bash
# Core
NODE_ENV=development
PORT=3000

# Database
MONGODB_URI=mongodb://localhost:27017/desk-db

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRE=24h

# SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

---

## API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete endpoint reference.

### Base URL
```
http://localhost:3000/api
```

### Authentication
All protected routes require JWT token:
```
Authorization: Bearer <token>
```

---

## Project Structure

```
src/
├── auth/           # Authentication & 2FA
├── users/          # User management
├── teams/          # Team management
├── projects/       # Project management
├── worksheets/     # Daily worksheets
├── leaves/         # Leave management
├── notifications/  # Notification system
├── audit/          # Audit logging
├── activity/       # Activity tracking
├── export/         # CSV export
├── import/         # CSV import
├── email/          # Email service
├── config/         # Configuration
├── database/       # MongoDB connection
├── shared/         # Utilities & filters
├── seed/           # Database seeding
└── main.ts         # Entry point
```

---

## Default Admin

On first startup, a default admin is created:

- **Email**: admin@company.com
- **Password**: Admin@123456

> Password change is required on first login.
