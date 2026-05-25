# M-Pesa Integration Setup Guide

## Overview

This app uses **Safaricom Daraja API** (Lipa Na M-Pesa Online / STK Push) to collect monthly contributions directly from members' phones.

**Flow:**
1. Member clicks "Pay via M-Pesa" and enters their phone number
2. App calls `/api/mpesa/stkpush` → Daraja sends a PIN prompt to the phone
3. App polls `/api/mpesa/query` every 5 seconds to check payment status
4. Safaricom also POSTs the result to `/api/mpesa/callback`
5. Member sees success or error screen

---

## Step 1: Create a Daraja Account

1. Go to https://developer.safaricom.co.ke
2. Sign up / log in
3. Click **My Apps → Add a New App**
4. Select **Lipa Na Mpesa Sandbox** (for testing) or **Lipa Na Mpesa Production**
5. Copy your **Consumer Key** and **Consumer Secret**
6. Under the app, find the **Lipa Na M-Pesa Online Passkey**

---

## Step 2: Set Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```env
MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_SHORTCODE=174379           # use your actual paybill in production
MPESA_PASSKEY=bfb279f9aa9...     # from Daraja portal
MPESA_CALLBACK_URL=https://...   # see Step 3
MPESA_ENV=sandbox
```

For **Cloudflare Workers** (production), set secrets via Wrangler:

```bash
wrangler secret put MPESA_CONSUMER_KEY
wrangler secret put MPESA_CONSUMER_SECRET
wrangler secret put MPESA_SHORTCODE
wrangler secret put MPESA_PASSKEY
wrangler secret put MPESA_CALLBACK_URL
wrangler secret put MPESA_ENV
```

---

## Step 3: Expose Callback URL (Local Development)

Safaricom needs to reach your `/api/mpesa/callback` endpoint. Use **ngrok** during development:

```bash
# Install ngrok: https://ngrok.com/download
ngrok http 3000
```

Copy the HTTPS URL (e.g. `https://abc123.ngrok-free.app`) and set:

```env
MPESA_CALLBACK_URL=https://abc123.ngrok-free.app/api/mpesa/callback
```

In production, use your real domain.

---

## Step 4: Test with Sandbox

Sandbox test phone numbers (trigger specific results):

| Phone | Result |
|-------|--------|
| `254708374149` | ✅ Successful payment |
| `254708374148` | ❌ Failed payment |

Run the app:

```bash
bun dev
# or
npm run dev
```

Go to `/dashboard` → click **Pay via M-Pesa** → enter a test number.

---

## Step 5: Go Live

1. Change `MPESA_ENV=production`
2. Replace shortcode with your real **Paybill number**
3. Update passkey with the production passkey from Daraja
4. Ensure callback URL is a live HTTPS endpoint
5. Apply for **Go Live** on the Daraja portal (requires business registration)

---

## Files

| File | Purpose |
|------|---------|
| `src/lib/mpesa.ts` | Daraja API helpers (token, STK push, query) |
| `src/routes/api/mpesa/stkpush.ts` | POST endpoint — triggers STK push |
| `src/routes/api/mpesa/query.ts` | POST endpoint — polls payment status |
| `src/routes/api/mpesa/callback.ts` | POST endpoint — receives Daraja webhook |
| `src/routes/dashboard.tsx` | Member dashboard + payment modal |
| `.env.example` | Environment variable template |

---

## Production Checklist

- [ ] Daraja Production app created and approved
- [ ] Real Paybill shortcode configured
- [ ] HTTPS callback URL deployed and accessible
- [ ] Cloudflare Worker secrets set via `wrangler secret put`
- [ ] `MPESA_ENV=production` in env
- [ ] Callback handler saves results to database (update `callback.ts`)
- [ ] Tested end-to-end with a real phone on production
