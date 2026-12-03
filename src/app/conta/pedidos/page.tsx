import { OrderList } from "@/components/account/OrderList/OrderList";
import { RequireAuth } from "@/components/auth/RequireAuth/RequireAuth";

export default function OrdersPage() {
  return (
    <RequireAuth>
      <OrderList />
    </RequireAuth>
  );
}
