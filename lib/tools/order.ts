import { orders } from "@/data/orders";

export function getOrder(orderId: string) {
  const order = orders.find(
    (order) => order.id.toUpperCase() === orderId.toUpperCase()
  );

  if (!order) {
    return {
      success: false,
      message: `Order ${orderId} was not found.`,
      order: null,
    };
  }

  return {
    success: true,
    message: "Order found successfully.",
    order,
  };
}