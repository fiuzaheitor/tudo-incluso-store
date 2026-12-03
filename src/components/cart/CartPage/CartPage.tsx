import { CartView } from "../CartView/CartView";
import styles from "./CartPage.module.scss";

export function CartPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Carrinho</h1>
      <CartView />
    </div>
  );
}
