import { RequireAuth } from "@/components/auth/RequireAuth/RequireAuth";
import { CheckoutView } from "../CheckoutView/CheckoutView";
import styles from "./CheckoutPage.module.scss";

export function CheckoutPage() {
  return (
    <div className={styles.page}>
      <RequireAuth next="/checkout">
        <CheckoutView />
      </RequireAuth>
    </div>
  );
}
