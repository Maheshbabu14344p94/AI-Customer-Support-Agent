import { refundPolicy } from "@/data/refund-policy";

export function getRefundPolicy() {
  return {
    success: true,
    message: "Refund policy retrieved successfully.",
    policy: refundPolicy,
  };
}