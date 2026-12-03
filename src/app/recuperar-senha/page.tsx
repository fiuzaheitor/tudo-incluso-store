import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm/ForgotPasswordForm";

export const metadata: Metadata = { title: "Recuperar senha" };

export default function ForgotPasswordPage() {
  return (
    <AuthCard title="Recuperar senha" text="Informe o e-mail da sua conta para receber as instruções de recuperação.">
      <ForgotPasswordForm />
    </AuthCard>
  );
}
