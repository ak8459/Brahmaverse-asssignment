# CRM Backend REST API

REST API for a CRM system built with Node.js, Express, MongoDB, and JWT.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` from `.env.example` and configure `MONGODB_URI` and `JWT_SECRET`.

3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

### Auth

- `POST /api/auth/register` — Register an employee/counselor (`name`, `email`, `password`).
- `POST /api/auth/login` — Login and get a JWT token (`email`, `password`).

### Leads / Enquiries

Protected endpoints require `Authorization: Bearer <token>`.

- `POST /api/leads` *(Public)* — Submit an enquiry (`name`, `email`, `courseInterest`, optional `phone`, `message`).
- `GET /api/leads/unclaimed` *(Protected)* — Fetch all unclaimed (public) leads.
- `PATCH /api/leads/:id/claim` *(Protected)* — Claim a lead for the logged-in counselor, making it private.
- `GET /api/leads/claimed` *(Protected)* — Fetch leads claimed by the logged-in counselor.
