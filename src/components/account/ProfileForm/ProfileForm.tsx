"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { Field } from "@/components/ui/Field/Field";
import { useAuth } from "@/contexts/AuthContext";
import type { User } from "@/types/api";
import { maskCep, onlyDigits, UFS } from "@/utils/format";
import { check, focusFirstError, type Errors } from "@/utils/validation";
import styles from "./ProfileForm.module.scss";

export function ProfileForm() {
  const { user, request, saveUser } = useAuth();
  const profile = user!;
  const [cep, setCep] = useState(maskCep(profile.zipCode ?? ""));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState({ ok: "", error: "" });
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (field: string) => String(data.get(field) ?? "").trim();
    const zip = onlyDigits(cep);
    const found = check({
      name: !value("name") && "Informe seu nome completo.",
      zipCode: zip.length > 0 && zip.length !== 8 && "O CEP precisa ter 8 dígitos.",
    });
    setErrors(found);
    setStatus({ ok: "", error: "" });
    if (Object.keys(found).length) return focusFirstError(form, found);

    setPending(true);
    try {
      const updated = await request<User>("/api/me", {
        method: "PUT",
        body: JSON.stringify({
          name: value("name"),
          phone: value("phone") || null,
          zipCode: zip || null,
          address: value("address") || null,
          city: value("city") || null,
          state: value("state") || null,
        }),
      });
      saveUser(updated);
      setStatus({ ok: "Alterações salvas.", error: "" });
    } catch (error) {
      setStatus({ ok: "", error: (error as Error).message });
    } finally {
      setPending(false);
    }
  }

  return (
    <section>
      <h2 className={styles.title}>Dados cadastrais</h2>
      <p className={styles.intro}>O endereço salvo aqui já vem preenchido quando você finaliza uma compra.</p>
      <form onSubmit={onSubmit} noValidate className={styles.form}>
        <div className={styles.fields}>
          <Field label="Nome completo" name="name" defaultValue={profile.name} autoComplete="name" error={errors.name} className={styles.wide} />
          <Field label="E-mail" name="email" defaultValue={profile.email} readOnly hint="O e-mail de acesso não pode ser alterado." />
          <Field label="Telefone" name="phone" type="tel" defaultValue={profile.phone ?? ""} autoComplete="tel" placeholder="(63) 99999-0000" />
          <Field
            label="CEP"
            name="zipCode"
            value={cep}
            onChange={(e) => setCep(maskCep(e.target.value))}
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            error={errors.zipCode}
          />
          <Field label="Endereço" name="address" defaultValue={profile.address ?? ""} autoComplete="street-address" placeholder="Rua, número e complemento" />
          <Field label="Cidade" name="city" defaultValue={profile.city ?? ""} autoComplete="address-level2" />
          <Field label="Estado" name="state" defaultValue={profile.state ?? ""} options={UFS} />
        </div>
        <div className={styles.actions}>
          <Button type="submit" disabled={pending}>
            {pending ? "Salvando..." : "Salvar alterações"}
          </Button>
          <p aria-live="polite" className={styles.status}>
            {status.ok && <span className={styles.ok}>{status.ok}</span>}
            {status.error && <span className={styles.fail}>{status.error}</span>}
          </p>
        </div>
      </form>
    </section>
  );
}
