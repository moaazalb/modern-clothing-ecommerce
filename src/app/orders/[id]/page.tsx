import type { Metadata } from "next";
import type { ReactElement } from "react";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { OrderDetails } from "@/components/orders/OrderDetails";

export const metadata: Metadata = {
  title: "Order Details",
};

interface OrderPageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    placed?: string;
  }>;
}

/**
 * Displays the details of a single order.
 *
 * @param props - Route parameters and query parameters.
 * @returns The protected order details page.
 */
export default async function OrderPage({
  params,
  searchParams,
}: OrderPageProps): Promise<ReactElement> {
  const [{ id }, query] = await Promise.all([params, searchParams]);

  return (
    <ProtectedRoute>
      <OrderDetails orderId={id} justPlaced={query.placed === "1"} />
    </ProtectedRoute>
  );
}
