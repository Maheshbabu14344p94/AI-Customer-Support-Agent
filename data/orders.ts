import { Order } from "@/types";

export const orders: Order[] = [
  // 1. Valid refund — delivered within 30 days
  {
    id: "ORD-1001",
    customerId: "CUST-001",
    productName: "Wireless Headphones",
    price: 4999,
    orderDate: "2026-07-20",
    deliveryDate: "2026-07-25",
    status: "DELIVERED",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 2. Refund window exceeded
  {
    id: "ORD-1002",
    customerId: "CUST-002",
    productName: "Smart Watch",
    price: 8999,
    orderDate: "2026-05-10",
    deliveryDate: "2026-05-15",
    status: "DELIVERED",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 3. Final sale item
  {
    id: "ORD-1003",
    customerId: "CUST-003",
    productName: "Clearance Gaming Mouse",
    price: 1999,
    orderDate: "2026-07-28",
    deliveryDate: "2026-08-01",
    status: "DELIVERED",
    isFinalSale: true,
    refundStatus: "NONE",
  },

  // 4. Already refunded
  {
    id: "ORD-1004",
    customerId: "CUST-004",
    productName: "Bluetooth Speaker",
    price: 3499,
    orderDate: "2026-07-01",
    deliveryDate: "2026-07-05",
    status: "DELIVERED",
    isFinalSale: false,
    refundStatus: "REFUNDED",
  },

  // 5. Valid refund
  {
    id: "ORD-1005",
    customerId: "CUST-005",
    productName: "Mechanical Keyboard",
    price: 6499,
    orderDate: "2026-07-30",
    deliveryDate: "2026-08-03",
    status: "DELIVERED",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 6. Cancelled order
  {
    id: "ORD-1006",
    customerId: "CUST-006",
    productName: "Laptop Stand",
    price: 2499,
    orderDate: "2026-07-15",
    deliveryDate: null,
    status: "CANCELLED",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 7. Processing — not delivered yet
  {
    id: "ORD-1007",
    customerId: "CUST-007",
    productName: "USB-C Hub",
    price: 1799,
    orderDate: "2026-08-10",
    deliveryDate: null,
    status: "PROCESSING",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 8. Valid refund
  {
    id: "ORD-1008",
    customerId: "CUST-008",
    productName: "Portable SSD",
    price: 7299,
    orderDate: "2026-07-18",
    deliveryDate: "2026-07-22",
    status: "DELIVERED",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 9. Refund window exceeded
  {
    id: "ORD-1009",
    customerId: "CUST-009",
    productName: "Webcam",
    price: 3999,
    orderDate: "2026-06-01",
    deliveryDate: "2026-06-05",
    status: "DELIVERED",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 10. Final sale
  {
    id: "ORD-1010",
    customerId: "CUST-010",
    productName: "Clearance Monitor",
    price: 12999,
    orderDate: "2026-07-22",
    deliveryDate: "2026-07-27",
    status: "DELIVERED",
    isFinalSale: true,
    refundStatus: "NONE",
  },

  // 11. Already refunded
  {
    id: "ORD-1011",
    customerId: "CUST-011",
    productName: "Wireless Charger",
    price: 1499,
    orderDate: "2026-07-10",
    deliveryDate: "2026-07-14",
    status: "DELIVERED",
    isFinalSale: false,
    refundStatus: "REFUNDED",
  },

  // 12. Valid refund
  {
    id: "ORD-1012",
    customerId: "CUST-012",
    productName: "Noise Cancelling Earbuds",
    price: 5999,
    orderDate: "2026-08-01",
    deliveryDate: "2026-08-05",
    status: "DELIVERED",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 13. Cancelled
  {
    id: "ORD-1013",
    customerId: "CUST-013",
    productName: "Tablet Case",
    price: 999,
    orderDate: "2026-08-02",
    deliveryDate: null,
    status: "CANCELLED",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 14. Valid refund
  {
    id: "ORD-1014",
    customerId: "CUST-014",
    productName: "Fitness Band",
    price: 2999,
    orderDate: "2026-07-29",
    deliveryDate: "2026-08-02",
    status: "DELIVERED",
    isFinalSale: false,
    refundStatus: "NONE",
  },

  // 15. Processing
  {
    id: "ORD-1015",
    customerId: "CUST-015",
    productName: "Smartphone Tripod",
    price: 1599,
    orderDate: "2026-08-11",
    deliveryDate: null,
    status: "PROCESSING",
    isFinalSale: false,
    refundStatus: "NONE",
  },
];