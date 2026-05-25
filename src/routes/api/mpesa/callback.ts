/**
 * M-Pesa Daraja callback endpoint
 *
 * Safaricom POSTs to this URL after the user completes (or cancels) a payment.
 * Set MPESA_CALLBACK_URL=https://yourdomain.com/api/mpesa/callback in your env.
 *
 * In production you should:
 *   1. Verify the request comes from Safaricom IP ranges
 *   2. Persist the result to your database (KV / D1 / Postgres)
 *   3. Emit a realtime event (WebSocket / SSE / push) to the waiting client
 *
 * For now we log the payload and return the required acknowledgement.
 */
import { createAPIFileRoute } from "@tanstack/react-start/api";

interface DarajaCallback {
  Body: {
    stkCallback: {
      MerchantRequestID: string;
      CheckoutRequestID: string;
      ResultCode: number;       // 0 = success
      ResultDesc: string;
      CallbackMetadata?: {
        Item: Array<{ Name: string; Value?: string | number }>;
      };
    };
  };
}

export const APIRoute = createAPIFileRoute("/api/mpesa/callback")({
  POST: async ({ request }) => {
    try {
      const payload = (await request.json()) as DarajaCallback;
      const cb = payload?.Body?.stkCallback;

      if (!cb) {
        return Response.json({ ResultCode: 1, ResultDesc: "Invalid payload" }, { status: 400 });
      }

      const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = cb;

      if (ResultCode === 0 && CallbackMetadata) {
        // Parse successful payment metadata
        const get = (name: string) =>
          CallbackMetadata.Item.find((i) => i.Name === name)?.Value;

        const receipt = get("MpesaReceiptNumber");
        const amount = get("Amount");
        const phone = get("PhoneNumber");
        const transDate = get("TransactionDate");

        console.log("[mpesa/callback] PAID", {
          CheckoutRequestID,
          receipt,
          amount,
          phone,
          transDate,
        });

        // TODO: Mark contribution as paid in your database here
        // e.g. await db.contributions.update({ checkoutRequestId: CheckoutRequestID, status: "paid", receipt })
      } else {
        console.warn("[mpesa/callback] FAILED", { CheckoutRequestID, ResultCode, ResultDesc });
      }

      // Daraja requires this exact acknowledgement within 5 seconds
      return Response.json({ ResultCode: 0, ResultDesc: "Accepted" });
    } catch (err) {
      console.error("[mpesa/callback] error", err);
      return Response.json({ ResultCode: 0, ResultDesc: "Accepted" }); // always ack to avoid retries
    }
  },
});
