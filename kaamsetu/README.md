# KaamSetu / KaamSaathi — Daily Labour Work Employment App

A user-friendly labour work employment application for people who need small daily jobs and workers who need nearby work. This project includes frontend and backend.

## Features

- Mobile responsive simple UI
- Language selection: English, Hindi, Marathi, Tamil, Telugu, Bengali
- Login with demo OTP `1234`
- Customer mode and Worker mode
- Post daily-life tasks like water pump, fan work, digging, construction, cleaning
- One-click job accept flow like ride apps
- Real-time notification system using Socket.IO
- Chat between worker and customer
- Live tracking demo / location event support
- Payment settlement / escrow demo APIs
- Extra work extra charge request policy
- Completion proof photo upload
- Wallet and transaction screens

## Folder Structure

```txt
kaamsetu-complete/
├── frontend/          React + Vite frontend
├── backend/           Node.js + Express + Socket.IO backend
├── package.json       Root scripts
└── README.md
```

## How to Run in VS Code

Open terminal in the main folder and run:

```bash
npm.cmd run install-all
npm.cmd run dev
```

If `npm` is blocked in PowerShell, use `npm.cmd` exactly as shown above.

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

## Demo Login

- Enter any name
- Enter any 10 digit mobile number
- OTP: `1234`

## Backend API Summary

- `POST /api/auth/send-otp`
- `POST /api/auth/verify`
- `GET /api/jobs`
- `POST /api/jobs`
- `POST /api/jobs/:id/apply`
- `PATCH /api/jobs/:id/status`
- `POST /api/jobs/:id/proof`
- `POST /api/jobs/:id/extra-work`
- `POST /api/jobs/:id/complete`
- `GET /api/chat/:jobId`
- `POST /api/chat/:jobId`
- `GET /api/payments/wallet`
- `POST /api/payments/escrow`

## Important Note

This is a working college/demo project. Payment and tracking are demo/simulation features, not real UPI/bank integration. For production, add real payment gateway, GPS permissions, KYC, safety verification, and database such as MongoDB Atlas.
