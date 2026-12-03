"use client";

import { useLayoutEffect, useState } from "react";
import { ShippingOptions } from "@/components/cart/ShippingOptions/ShippingOptions";
import { Button } from "@/components/ui/Button/Button";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import { Field } from "@/components/ui/Field/Field";
import { Loading } from "@/components/ui/Loading/Loading";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useShippingChoice } from "@/hooks/useShippingChoice";
import { useShippingQuote } from "@/hooks/useShippingQuote";
import type { Order, PaymentMethod } from "@/types/api";
import { maskCep, money, onlyDigits, UFS } from "@/utils/format";
import { check, focusFirstError, type Errors } from "@/utils/validation";
import { CheckoutStep } from "../CheckoutStep/CheckoutStep";
import { CheckoutSummary } from "../CheckoutSummary/CheckoutSummary";
import { OrderSuccess } from "../OrderSuccess/OrderSuccess";
import { PaymentOptions } from "../PaymentOptions/PaymentOptions";
import styles from "./CheckoutView.module.scss";

export function CheckoutView() {
  const { user, request } = useAuth();
  const { lines, ready, subtotal, clear } = useCart();
  const profile = user!;
  const { zipCode: zip, method, setZipCode, setMethod } = useShippingChoice(profile.zipCode ?? "");
  const [payment, setPayment] = useState<PaymentMethod>("pix");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const needsShipping = lines.some((line) => line.type !== "service");
  const { quote, error: quoteError, loading, option } = useShippingQuote(needsShipping ? zip : "", lines, method);

  // ao voltar para esta página pelo histórico, a confirmação anterior não deve reaparecer
  useLayoutEffect(() => () => setOrder(null), []);

  if (!ready) return <Loading />;
  if (order) return <OrderSuccess order={order} />;

  if (!lines.length) {
    return (
      <EmptyState title="Seu carrinho está vazio" text="Adicione itens ao carrinho para finalizar uma compra.">
        <Button href="/produtos">Ver produtos</Button>
      </EmptyState>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const address = String(data.get("address") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const state = String(data.get("state") ?? "");
    const found = check({
      zipCode: zip.length !== 8 && "Informe um CEP com 8 dígitos.",
      address: !address && "Informe rua, número e complemento.",
      city: !city && "Informe a cidade.",
      state: !state && "Selecione o estado.",
      shipping: needsShipping && !option && "Escolha uma opção de frete.",
    });
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) return focusFirstError(form, found);

    setPending(true);
    try {
      const created = await request<Order>("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          items: lines.map((line) => ({ itemId: line.id, quantity: line.quantity, rentalDays: line.rentalDays })),
          zipCode: zip,
          address: `${address}, ${city}, ${state}`,
          shippingMethod: needsShipping ? option?.method : null,
          paymentMethod: payment,
        }),
      });
      clear();
      setOrder(created);
    } catch (error) {
      setFormError((error as Error).message);
    } finally {
      setPending(false);
    }
  }

  function clearError(e: React.FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name;
    if (!errors[name]) return;
    setErrors((previous) => {
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  const shippingLabel = !needsShipping ? "Sem frete" : !option ? "A calcular" : option.price === 0 ? "Grátis" : money(option.price);

  return (
    <>
      <h1 className={styles.title}>Finalizar compra</h1>
      <form onSubmit={onSubmit} onChange={clearError} noValidate className={styles.form}>
        <div className={styles.steps}>
          <CheckoutStep n={1} title="Endereço">
            <div className={styles.address}>
              <Field
                label="CEP"
                name="zipCode"
                value={maskCep(zip)}
                onChange={(e) => setZipCode(onlyDigits(e.target.value))}
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="00000-000"
                error={errors.zipCode}
              />
              <Field
                label="Endereço"
                name="address"
                defaultValue={profile.address ?? ""}
                autoComplete="street-address"
                placeholder="Rua, número e complemento"
                error={errors.address}
                className={styles.wide}
              />
              <Field label="Cidade" name="city" defaultValue={profile.city ?? ""} autoComplete="address-level2" error={errors.city} className={styles.wide} />
              <Field label="Estado" name="state" defaultValue={profile.state ?? ""} options={UFS} error={errors.state} />
            </div>
          </CheckoutStep>

          {needsShipping && (
            <CheckoutStep n={2} title="Frete">
              {zip.length !== 8 ? (
                <p className={styles.muted}>Informe o CEP para ver as opções de entrega.</p>
              ) : loading ? (
                <p className={styles.muted}>Calculando o frete...</p>
              ) : quoteError ? (
                <p className={styles.danger}>{quoteError}</p>
              ) : (
                quote && <ShippingOptions quote={quote} value={option?.method} onChange={setMethod} />
              )}
              {errors.shipping && <p className={styles.fieldError}>{errors.shipping}</p>}
            </CheckoutStep>
          )}

          <CheckoutStep n={needsShipping ? 3 : 2} title="Pagamento">
            <PaymentOptions value={payment} onChange={setPayment} />
          </CheckoutStep>
        </div>

        <CheckoutSummary
          lines={lines}
          subtotal={subtotal}
          shippingLabel={shippingLabel}
          total={subtotal + (option?.price ?? 0)}
          pending={pending}
          error={formError}
        />
      </form>
    </>
  );
}
