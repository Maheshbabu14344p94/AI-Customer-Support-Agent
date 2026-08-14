import { validateRefund } from "@/lib/services/refund-validator";

export function validateRefundEligibility(
  customerId: string,
  orderId: string
) {
  const decision = validateRefund(customerId, orderId);

  return {
    success: true,
    message: decision.approved
      ? "Refund is eligible."
      : "Refund is not eligible.",
    decision,
  };
}