"use client";

import Link from "next/link";
import { useState } from "react";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { Field } from "@/components/ui/Field/Field";
import { FormError } from "@/components/ui/FormError/FormError";
import { api } from "@/services/api";
import { check, emailError, focusFirstError, type Errors } from "@/utils/validation";
import styles from "./ForgotPasswordForm.module.scss";

export function ForgotPasswordForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "").trim();
    const found = check({ email: emailError(email) });
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) return focusFirstError(form, found);

    setPending(true);
    try {
      const result = await api<{ message: string }>("/api/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
      setMessage(result.message);
    } catch (error) {
      setFormError((error as Error).message);
    } finally {
      setPending(false);
    }
  }

  if (message) {
    return (
      <div role="status" className={styles.done}>
        <p className={styles.success}>
          <MailCheck aria-hidden size={20} className={styles.successIcon} />
          {message}
        </p>
        <Button href="/entrar" variant="ghost" block>
          Voltar para o login
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={styles.form}>
      <Field label="E-mail" name="email" type="email" autoComplete="email" error={errors.email} />
      {formError && <FormError>{formError}</FormError>}
      <Button type="submit" disabled={pending} block>
        {pending ? "Enviando..." : "Enviar instruções"}
      </Button>
      <p className={styles.switch}>
        Lembrou a senha?{" "}
        <Link href="/entrar" className={styles.switchLink}>
          Entrar
        </Link>
      </p>
    </form>
  );
}
