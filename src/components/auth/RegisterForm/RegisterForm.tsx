"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { Field } from "@/components/ui/Field/Field";
import { FormError } from "@/components/ui/FormError/FormError";
import { useAuth } from "@/contexts/AuthContext";
import { check, emailError, focusFirstError, passwordError, safeNext, type Errors } from "@/utils/validation";
import styles from "./RegisterForm.module.scss";

export function RegisterForm() {
  const { user, register } = useAuth();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (user) router.replace(next);
  }, [user, next, router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (field: string) => String(data.get(field) ?? "");
    const [name, email, phone] = [value("name").trim(), value("email").trim(), value("phone").trim()];
    const [password, confirm] = [value("password"), value("confirm")];
    const found = check({
      name: !name && "Informe seu nome completo.",
      email: emailError(email),
      password: passwordError(password),
      confirm: !confirm ? "Repita a senha para confirmar." : confirm !== password && "As senhas não são iguais.",
    });
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) return focusFirstError(form, found);

    setPending(true);
    try {
      await register({ name, email, password, phone: phone || undefined });
    } catch (error) {
      setFormError((error as Error).message);
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className={styles.form}>
      <Field label="Nome completo" name="name" autoComplete="name" error={errors.name} />
      <Field label="E-mail" name="email" type="email" autoComplete="email" error={errors.email} />
      <Field label="Telefone (opcional)" name="phone" type="tel" autoComplete="tel" placeholder="(63) 99999-0000" />
      <Field label="Senha" name="password" type="password" autoComplete="new-password" hint="Pelo menos 6 caracteres." error={errors.password} />
      <Field label="Confirmar senha" name="confirm" type="password" autoComplete="new-password" error={errors.confirm} />
      {formError && <FormError>{formError}</FormError>}
      <Button type="submit" disabled={pending} block>
        {pending ? "Criando conta..." : "Criar conta"}
      </Button>
      <p className={styles.switch}>
        Já tem conta?{" "}
        <Link
          href={{ pathname: "/entrar", query: next === "/conta" ? {} : { next } }}
          className={styles.switchLink}
        >
          Entrar
        </Link>
      </p>
    </form>
  );
}
