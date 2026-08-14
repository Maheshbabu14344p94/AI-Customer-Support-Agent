import { customers } from "@/data/customers";
import { orders } from "@/data/orders";
import { refundPolicy } from "@/data/refund-policy";
import { RefundDecision } from "@/types";

export function validateRefund(
  customerId: string,
  orderId: string
): RefundDecision {
  // 1. Check if customer exists
  const customer = customers.find((customer) => customer.id === customerId);

  if (!customer) {
    return {
      approved: false,
      reason: "Customer not found.",
    };
  }

  // 2. Check if order exists
  const order = orders.find((order) => order.id === orderId);

  if (!order) {
    return {
      approved: false,
      reason: "Order not found.",
    };
  }

  // 3. Check order ownership
  if (order.customerId !== customerId) {
    return {
      approved: false,
      reason:
        "This order does not belong to the customer making the refund request.",
    };
  }

  // 4. Check order status
  if (order.status !== "DELIVERED") {
    return {
      approved: false,
      reason:
        "Only successfully delivered orders are eligible for a standard refund.",
    };
  }

  // 5. Check final sale
  if (order.isFinalSale) {
    return {
      approved: false,
      reason:
        "This product was marked as a final sale item and is not eligible for a refund.",
    };
  }

  // 6. Check previous refund
  if (order.refundStatus === "REFUNDED") {
    return {
      approved: false,
      reason: "This order has already been refunded.",
    };
  }

  // 7. Check delivery date
  if (!order.deliveryDate) {
    return {
      approved: false,
      reason: "The order does not have a valid delivery date.",
    };
  }

  // 8. Check 30-day refund window
  const deliveryDate = new Date(order.deliveryDate);
  const today = new Date();

  const differenceInMilliseconds =
    today.getTime() - deliveryDate.getTime();

  const daysSinceDelivery = Math.floor(
    differenceInMilliseconds / (1000 * 60 * 60 * 24)
  );

  if (daysSinceDelivery > refundPolicy.refundWindowDays) {
    return {
      approved: false,
      reason: `The refund request was made ${daysSinceDelivery} days after delivery. Our refund policy allows refunds only within ${refundPolicy.refundWindowDays} days of delivery.`,
    };
  }

  // All checks passed
  return {
    approved: true,
    reason:
      "The order meets all refund policy requirements and is eligible for a refund.",
    refundAmount: order.price,
  };
}