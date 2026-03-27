# PayBridge – Cross-Border Payment Infrastructure Platform

A clean, modern fintech web application UI built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Features

- **Authentication**: Login (magic link) & Signup
- **Dashboard**: Recent transactions, status badges
- **Payment Flow**: USD input, country select, local currency conversion, submit payment
- **Payment Confirmation**: Success state, transaction reference, processing message
- **Transaction History**: List of transactions, status, amounts
- **Minimal, trustworthy, professional UI**
- **Mock API integration** (no backend logic)

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app/` – App Router pages
- `src/features/` – Feature modules (auth, dashboard, payment, transactions)
- `src/components/` – Reusable UI components
- `src/lib/` – API integration (mocked)
- `src/types/` – TypeScript types

## API Awareness

- **POST `/api/initiate-payment`**: Initiate payment, returns local amount & transactionId
- **GET `/api/transactions`**: List of transactions

## UX Principles

- Stripe-level simplicity
- Loading & error states
- Clear, trustworthy messaging
- Card-based layouts

---

_This project is frontend-only. Backend endpoints are mocked for demo purposes._
