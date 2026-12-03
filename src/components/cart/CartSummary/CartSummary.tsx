"use client";

import Link from "next/link";
import { useId } from "react";
import { Button } from "@/components/ui/Button/Button";
import { useShippingChoice } from "@/hooks/useShippingChoice";
import { useShippingQuote } from "@/hooks/useShippingQuote";
import type { CartLine } from "@/types/cart";
import { cx } from "@/utils/cx";
import { maskCep, money, onlyDigits, plural } from "@/utils/format";
import { ShippingOptions } from "../ShippingOptions/ShippingOptions";
import styles from "./CartSummary.module.scss";

type Props = { lines: CartLine[]; count: number; subtotal: number };

export function CartSummary({ lines, count, subtotal }: Props) {
  const { zipCode, method, setZipCode, setMethod } = useShippingChoice();
  const cepId = useId();
  const needsShipping = lines.some((line) => line.type !== "service");
  const { quote, error, loading, option } = useShippingQuote(needsShipping ? zipCode : "", lines, method);
  const shippingLabel = !needsShipping ? "Sem frete" : !option ? "A calcular" : option.price === 0 ? "Grátis" : money(option.price);

  return (
    <section className={styles.summary}>
      <h2 className={styles.title}>Resumo do pedido</h2>
      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt className={styles.label}>Subtotal ({plural(count, "item", "itens")})</dt>
          <dd className={styles.value}>{money(subtotal)}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>Frete</dt>
          <dd className={styles.value}>{shippingLabel}</dd>
        </div>
      </dl>

      {needsShipping ? (
        <div className={styles.block}>
          <label htmlFor={cepId} className={styles.cepLabel}>
            Calcular frete
          </label>
          <input
            id={cepId}
            value={maskCep(zipCode)}
            onChange={(e) => setZipCode(onlyDigits(e.target.value))}
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            aria-describedby={`${cepId}-msg`}
            className={styles.cep}
          />
          <p id={`${cepId}-msg`} aria-live="polite" className={cx(styles.message, error && styles.error)}>
            {error || (loading ? "Calculando o frete..." : quote ? "Escolha a forma de envio." : "Digite o CEP de entrega para ver os prazos.")}
          </p>
          {quote && (
            <div className={styles.options}>
              <ShippingOptions quote={quote} value={option?.method} onChange={setMethod} />
            </div>
          )}
        </div>
      ) : (
        <p className={cx(styles.block, styles.services)}>Seu carrinho tem apenas serviços, então não há frete.</p>
      )}

      <div className={styles.total}>
        <span className={styles.totalLabel}>Total</span>
        <span className={styles.totalValue}>{money(subtotal + (option?.price ?? 0))}</span>
      </div>
      {needsShipping && !option && <p className={styles.withoutShipping}>sem o frete</p>}

      <Button href="/checkout" block className={styles.checkout}>
        Finalizar compra
      </Button>
      <Link href="/produtos" className={styles.continue}>
        Continuar comprando
      </Link>
    </section>
  );
}
