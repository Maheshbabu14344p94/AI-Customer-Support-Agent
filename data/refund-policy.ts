export const refundPolicy = {
  refundWindowDays: 30,

  rules: [
    {
      id: "REFUND_WINDOW",
      description:
        "Refund requests must be submitted within 30 days of the order delivery date.",
    },
    {
      id: "FINAL_SALE",
      description: "Final sale products are not eligible for refunds.",
    },
    {
      id: "ALREADY_REFUNDED",
      description: "An order can only receive one refund.",
    },
    {
      id: "ORDER_OWNERSHIP",
      description:
        "The refund request must be made by the customer who placed the order.",
    },
    {
      id: "ORDER_STATUS",
      description:
        "Only successfully delivered orders are eligible for a standard refund.",
    },
    {
      id: "REFUND_AMOUNT",
      description:
        "The refund amount cannot exceed the original order amount.",
    },
  ],
} as const;