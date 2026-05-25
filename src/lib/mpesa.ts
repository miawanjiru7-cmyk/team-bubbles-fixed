/**
 * M-Pesa Daraja API integration helpers
 *
 * Required environment variables (set in .env or Cloudflare Workers secrets):
 *
 *   MPESA_CONSUMER_KEY      – From Safaricom Daraja portal
 *   MPESA_CONSUMER_SECRET   – From Safaricom Daraja portal
 *   MPESA_SHORTCODE         – Your Paybill or Till number (e.g. 522522)
 *   MPESA_PASSKEY           – Lipa Na M-Pesa Online Passkey from Daraja
 *   MPESA_CALLBACK_URL      – Publicly accessible HTTPS URL for callbacks
 *                             e.g. https://yourdomain.com/api/mpesa/callback
 *   MPESA_ENV               – "sandbox" | "production"  (default: sandbox)
 *
 * Sandbox test credentials: https://developer.safaricom.co.ke/test_credentials
 *   Shortcode: 174379
 *   Passkey: bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919
 *   Phone: 254708374149 (triggers success), 254708374148 (triggers failure)
 */

const BASE_URL = {
  sandbox: "https://sandbox.safaricom.co.ke",
  production: "https://api.safaricom.co.ke",
};

function getEnv(key: string): string {
  // Works with Vite SSR (import.meta.env) and Cloudflare Workers (process.env / env bindings)
  const val =
    (typeof process !== "undefined" && process.env?.[key]) ||
    (typeof import.meta !== "undefined" && (import.meta.env as Record<string, string>)?.[key]);
  if (!val) throw new Error(`Missing env var: ${key}`);
  return val;
}

function getBaseUrl() {
  const env = (typeof process !== "undefined" && process.env?.MPESA_ENV) || "sandbox";
  return BASE_URL[env as keyof typeof BASE_URL] ?? BASE_URL.sandbox;
}

/** Fetch a short-lived OAuth2 access token from Daraja */
export async function getMpesaToken(): Promise<string> {
  const consumerKey = getEnv("MPESA_CONSUMER_KEY");
  const consumerSecret = getEnv("MPESA_CONSUMER_SECRET");
  const credentials = btoa(`${consumerKey}:${consumerSecret}`);

  const res = await fetch(`${getBaseUrl()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${credentials}` },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Daraja token error ${res.status}: ${text}`);
  }

  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

/** Build the Base64 password: Base64(shortcode + passkey + timestamp) */
function buildPassword(shortcode: string, passkey: string, timestamp: string): string {
  return btoa(`${shortcode}${passkey}${timestamp}`);
}

/** Format a Date as YYYYMMDDHHmmss */
function getTimestamp(date = new Date()): string {
  return date
    .toISOString()
    .replace(/[-T:.Z]/g, "")
    .slice(0, 14);
}

export interface StkPushRequest {
  phone: string;   // Kenyan number, any format — we normalise to 2547XXXXXXXX
  amount: number;  // KSh integer
  accountRef: string;
  description?: string;
}

export interface StkPushResponse {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResponseCode: string;       // "0" = success
  ResponseDescription: string;
  CustomerMessage: string;
}

/** Normalise a phone number to 2547XXXXXXXX */
function normalisePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("2547") || digits.startsWith("2541")) return digits;
  if (digits.startsWith("07") || digits.startsWith("01")) return `254${digits.slice(1)}`;
  if (digits.startsWith("7") || digits.startsWith("1")) return `254${digits}`;
  return digits;
}

/** Send an STK Push (Lipa Na M-Pesa Online) to the user's phone */
export async function stkPush(req: StkPushRequest): Promise<StkPushResponse> {
  const shortcode = getEnv("MPESA_SHORTCODE");
  const passkey = getEnv("MPESA_PASSKEY");
  const callbackUrl = getEnv("MPESA_CALLBACK_URL");
  const token = await getMpesaToken();
  const timestamp = getTimestamp();
  const password = buildPassword(shortcode, passkey, timestamp);
  const phone = normalisePhone(req.phone);

  const body = {
    BusinessShortCode: shortcode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: "CustomerPayBillOnline",
    Amount: Math.round(req.amount),
    PartyA: phone,
    PartyB: shortcode,
    PhoneNumber: phone,
    CallBackURL: callbackUrl,
    AccountReference: req.accountRef,
    TransactionDesc: req.description ?? req.accountRef,
  };

  const res = await fetch(`${getBaseUrl()}/mpesa/stkpush/v1/processrequest`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Daraja STK error ${res.status}: ${text}`);
  }

  return res.json() as Promise<StkPushResponse>;
}

export interface StkQueryResponse {
  ResponseCode: string;
  ResponseDescription: string;
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResultCode: string;   // "0" = paid, "1032" = cancelled by user, "1037" = timeout
  ResultDesc: string;
}

/** Query the status of an STK Push transaction */
export async function stkQuery(checkoutRequestId: string): Promise<StkQueryResponse> {
  const shortcode = getEnv("MPESA_SHORTCODE");
  const passkey = getEnv("MPESA_PASSKEY");
  const token = await getMpesaToken();
  const timestamp = getTimestamp();
  const password = buildPassword(shortcode, passkey, timestamp);

  const res = await fetch(`${getBaseUrl()}/mpesa/stkpushquery/v1/query`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Daraja query error ${res.status}: ${text}`);
  }

  return res.json() as Promise<StkQueryResponse>;
}
