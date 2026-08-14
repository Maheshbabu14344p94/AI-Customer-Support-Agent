export interface Customer {
  id: string;
  name: string;
  email: string;
  loyaltyTier: "Bronze" | "Silver" | "Gold";
  accountCreatedAt: string;
}

export interface Order {
  id: string;
  customerId: string;
  productName: string;
  price: number;
  orderDate: string;
  deliveryDate: string | null;
  status: "DELIVERED" | "PROCESSING" | "CANCELLED";
  isFinalSale: boolean;
  refundStatus: "NONE" | "APPROVED" | "REFUNDED" | "DENIED";
}

export interface RefundDecision {
  approved: boolean;
  reason: string;
  refundAmount?: number;
}

export interface ReasoningLog {
  id: string;
  timestamp: string;
  type: "INFO" | "TOOL_CALL" | "SUCCESS" | "WARNING" | "ERROR" | "DECISION";
  message: string;
}