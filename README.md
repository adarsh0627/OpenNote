# 📚 OpenNote

A full-stack marketplace for buying and selling notes, books and other study material. Anyone can browse without an account. Signed-in users can upload, buy and earn.

**🌐 Live demo:** https://opennote.vercel.app/


## 📸 Screenshots

| Home | Note Details |
|---|---|
| ![Home page](screenshots/home.png) | ![Note details](screenshots/note-details.png) |

| Wallet | Admin Dashboard |
|---|---|
| ![Wallet](screenshots/wallet.png) | ![Admin dashboard](screenshots/admin.png) |


## ✨ Features

**Visitors**
- Browse available notes and view their details

**Users**
- Sign up and sign in with JWT authentication
- Upload PDF material with a thumbnail, tags and price (free, or ₹10 and above)
- Claim free notes or buy paid ones through Razorpay
- View purchases and notifications
- Track earnings in a wallet and request payouts by UPI or bank transfer (minimum ₹50)

**Admin**
- See platform stats, users, notes and purchases
- Approve or reject payout requests
- Remove notes

## 💰 How payments work

1. A buyer pays through Razorpay, and the money goes to the platform account.
2. The platform keeps a 20% fee (configurable) and credits 80% to the seller's wallet.
3. The seller requests a payout.
4. The admin sends the money and approves the request. A rejected request is refunded to the wallet.

## 🛠️ Tech Stack

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, React Router, Axios, Lucide icons |
| Backend | Node.js, Express, MongoDB, Mongoose |
| Auth and security | JWT, bcrypt, Helmet, CORS, rate limiting |
| Services | Cloudinary (file storage), Razorpay (payments) |

## 📁 Project Structure

```
note_bazar/
├── backend/
│   └── src/
│       ├── config/        # Database, Cloudinary, Razorpay
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── validators/
│       └── server.js
└── frontend/
    └── src/
        ├── api/
        ├── components/
        ├── context/
        └── pages/
```

## 🚀 Getting Started

**You need:** Node.js 22.12 or newer, a MongoDB database, a Cloudinary account and Razorpay test keys.

```bash
git clone https://github.com/YOUR_USERNAME/note_bazar.git
cd note_bazar
```

### Backend

Create `backend/.env`:

```env
PORT=4000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:5173

DB_URI=
JWT_SECRET=
JWT_EXPIRE=15m
JWT_REFRESH_SECRET=
JWT_REFRESH_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

PLATFORM_COMMISSION=20
ADMIN_EMAIL=
```

```bash
cd backend
npm install
npm run dev
```

### Frontend

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:4000/api/v1
VITE_ADMIN_EMAIL=
```

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

## 🔌 API Overview

All routes start with `/api/v1`.

| Route | Purpose |
|---|---|
| `/auth` | Sign up, sign in, profile |
| `/notes` | List, view, upload, delete, get file link |
| `/payment` | Create order, verify payment, claim free note |
| `/purchases` | User's purchases |
| `/wallet` | Balance, payment details, payout requests |
| `/notifications` | List and mark as read |
| `/admin` | Stats, users, notes, purchases, payouts |
