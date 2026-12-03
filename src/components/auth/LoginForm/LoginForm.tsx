"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { Field } from "@/components/ui/Field/Field";
import { FormError } from "@/components/ui/FormError/FormError";
import { useAuth } from "@/contexts/AuthContext";
import { check, emailError, focusFirstError, safeNext, type Errors } from "@/utils/validation";
import styles from "./LoginForm.module.scss";

export function LoginForm() {
  const { user, login } = useAuth();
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
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));
    const found = check({ email: emailError(email), password: !password && "Informe sua senha." });
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) return focusFirstError(form, found);

    setPending(true);
    try {
      await login(email, password);
    } catch (error) {
      setFormError((error as Error).message);
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className={styles.form}>
      <Field label="E-mail" name="email" type="email" autoComplete="email" error={errors.email} />
      <Field label="Senha" name="password" type="password" autoComplete="current-password" error={errors.password} />
      <div className={styles.forgot}>
        <Link href="/recuperar-senha" className={styles.forgotLink}>
          Esqueci minha senha
        </Link>
      </div>
      {formError && <FormError>{formError}</FormError>}
      <Button type="submit" disabled={pending} block>
        {pending ? "Entrando..." : "Entrar"}
      </Button>
      <p className={styles.switch}>
        Ainda não tem conta?{" "}
        <Link
          href={{ pathname: "/cadastro", query: next === "/conta" ? {} : { next } }}
          className={styles.switchLink}
        >
          Criar conta
        </Link>
      </p>
      <p className={styles.demo}>
        Conta de demonstração: <span className={styles.demoValue}>cliente@tudoincluso.dev</span>, senha{" "}
        <span className={styles.demoValue}>Cliente@123</span>
      </p>
    </form>
  );
}
