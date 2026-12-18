# MyPortfolio Backend (`server/`)

Node.js + Express + Mongoose + Razorpay API server for service bookings, online payments, and contact inquiries.

## Prerequisites

- Node.js 18+ (tested with Node 24)
- A MongoDB Atlas cluster (or local MongoDB instance)
- A Razorpay account (Test Mode keys to start)

## Local Setup

1. Install dependencies in `server/` and `client/`:

   ```bash
   cd server
   npm install

   cd ../client
   npm install
   ```

2. Create `server/.env` from `server/.env.example`:

   ```bash
   cd ../server
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Enter your MongoDB Atlas and Razorpay credentials in `server/.env`:

   ```env
   PORT=5000
   NODE_ENV=development
   CLIENT_ORIGIN=http://localhost:5173
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/myportfolio?retryWrites=true&w=majority&appName=MyPortfolio
   RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxx
   RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
   ```

   **Where to get each credential later:**
   - **`MONGODB_URI`**:
     1. In MongoDB Atlas, create a cluster and add a database user under **Database Access**.
     2. Allow your IP (or `0.0.0.0/0` for local testing) under **Network Access**.
     3. Click **Connect → Drivers** on your cluster, copy the connection string, replace `<username>` and `<password>` (URL-encoding special characters in the password), and paste it into `MONGODB_URI` in `server/.env`.
   - **`RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`**:
     1. Log in to the Razorpay Dashboard and switch to **Test Mode**.
     2. Go to **Account & Settings → API Keys** and generate a Test Key pair.
     3. Paste **Key ID** into `RAZORPAY_KEY_ID` and **Key Secret** into `RAZORPAY_KEY_SECRET` in `server/.env`.
     4. Never put `RAZORPAY_KEY_SECRET` or `MONGODB_URI` in `client/` or commit `server/.env` (excluded via `.gitignore`). The frontend fetches only `RAZORPAY_KEY_ID` from the backend at order creation / `/api/payments/config`.

4. Start the backend and frontend locally in separate terminals:

   ```bash
   # Terminal 1 (Backend)
   cd server
   npm start
   ```

   ```bash
   # Terminal 2 (Frontend - proxies /api to http://localhost:5000)
   cd client
   npm run dev
   ```

   > If you host the frontend and backend on different origins, set `CLIENT_ORIGIN` in `server/.env` to your frontend URL and `VITE_API_BASE_URL` in `client/.env` to your backend URL.

## API Endpoints

- `GET /api/health` — Returns server status, MongoDB connection state, and whether Razorpay keys are configured.
- `POST /api/bookings` — Validates booking fields and creates a booking with `paymentStatus: "pending"` and server-calculated INR pricing (`₹15,000` for `web-development`, `₹3,500` for `it-services`).
- `GET /api/bookings/:bookingId` — Returns a sanitized booking record for payment review and confirmation verification.
- `GET /api/payments/config` — Returns public Razorpay status and `keyId` only (`null` when unconfigured).
- `POST /api/payments/create-order` — Creates a Razorpay order in paise using the server-side service price, links `razorpayOrderId` to the pending booking, and rejects already-paid bookings (`409`).
- `POST /api/payments/verify` — Verifies `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature` via HMAC SHA-256 (`RAZORPAY_KEY_SECRET`), checks order/booking ownership, and atomically marks the booking `paid`.
- `POST /api/payments/failure` — Records failed or cancelled payment attempts on unpaid bookings without ever downgrading a paid booking.
- `POST /api/contact` — Validates and saves contact inquiries (`name`, `email`, `subject`, `message`).
