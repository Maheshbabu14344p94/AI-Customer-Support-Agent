import { customers } from "@/data/customers";

export function getCustomer(customerId: string) {
  const customer = customers.find(
    (customer) => customer.id.toUpperCase() === customerId.toUpperCase()
  );

  if (!customer) {
    return {
      success: false,
      message: `Customer ${customerId} was not found.`,
      customer: null,
    };
  }

  return {
    success: true,
    message: "Customer found successfully.",
    customer,
  };
}