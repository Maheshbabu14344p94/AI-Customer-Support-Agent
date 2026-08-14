import { FunctionDeclaration, Type } from "@google/genai";

export const refundAgentTools: FunctionDeclaration[] = [
  {
    name: "get_customer",
    description:
      "Get customer information from the CRM database using a customer ID.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        customerId: {
          type: Type.STRING,
          description: "Customer ID, for example CUST-001.",
        },
      },
      required: ["customerId"],
    },
  },
  {
    name: "get_order",
    description:
      "Get order information from the CRM database using an order ID.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        orderId: {
          type: Type.STRING,
          description: "Order ID, for example ORD-1001.",
        },
      },
      required: ["orderId"],
    },
  },
  {
    name: "get_refund_policy",
    description:
      "Retrieve the current strict e-commerce refund policy before making a refund decision.",
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
  {
    name: "validate_refund_eligibility",
    description:
      "Validate whether an order is eligible for a refund. This MUST be called before giving a final approval or denial.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        customerId: {
          type: Type.STRING,
          description: "The customer ID.",
        },
        orderId: {
          type: Type.STRING,
          description: "The order ID.",
        },
      },
      required: ["customerId", "orderId"],
    },
  },
];