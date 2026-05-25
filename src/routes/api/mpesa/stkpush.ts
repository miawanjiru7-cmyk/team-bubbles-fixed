import { createAPIFileRoute } from "@tanstack/react-start/api";
import { stkPush } from "@/lib/mpesa";

export const APIRoute = createAPIFileRoute("/api/mpesa/stkpush")({
  POST: async ({ request }) => {
    try {
      const body = (await request.json()) as {
        phone: string;
        amount: number;
        accountRef: string;
        description?: string;
      };

      if (!body.phone || !body.amount || !body.accountRef) {
        return Response.json(
          { error: "Missing required fields: phone, amount, accountRef" },
          { status: 400 }
        );
      }

      const result = await stkPush(body);

      if (result.ResponseCode !== "0") {
        return Response.json(
          { error: result.ResponseDescription ?? "STK push failed" },
          { status: 502 }
        );
      }

      return Response.json({
        checkoutRequestId: result.CheckoutRequestID,
        merchantRequestId: result.MerchantRequestID,
        customerMessage: result.CustomerMessage,
      });
    } catch (err) {
      console.error("[mpesa/stkpush]", err);
      return Response.json(
        { error: err instanceof Error ? err.message : "Internal error" },
        { status: 500 }
      );
    }
  },
});
