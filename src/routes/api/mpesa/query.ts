import { createAPIFileRoute } from "@tanstack/react-start/api";
import { stkQuery } from "@/lib/mpesa";

export const APIRoute = createAPIFileRoute("/api/mpesa/query")({
  POST: async ({ request }) => {
    try {
      const body = (await request.json()) as { checkoutRequestId: string };

      if (!body.checkoutRequestId) {
        return Response.json(
          { error: "Missing checkoutRequestId" },
          { status: 400 }
        );
      }

      const result = await stkQuery(body.checkoutRequestId);

      // ResultCode "0"    → paid
      // ResultCode "1032" → cancelled by user
      // ResultCode "1037" → timeout (user didn't respond)
      // ResponseCode "1"  → query still pending (not yet processed)
      return Response.json({
        resultCode: result.ResultCode,
        resultDesc: result.ResultDesc,
        responseCode: result.ResponseCode,
      });
    } catch (err) {
      console.error("[mpesa/query]", err);
      return Response.json(
        { error: err instanceof Error ? err.message : "Internal error" },
        { status: 500 }
      );
    }
  },
});
