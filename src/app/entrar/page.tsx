import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { AuthFormSkeleton } from "@/components/auth/AuthFormSkeleton/AuthFormSkeleton";
import { LoginForm } from "@/components/auth/LoginForm/LoginForm";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <AuthCard title="Entrar na sua conta" text="Acompanhe pedidos, serviços e locações, e finalize compras em poucos passos.">
      <Suspense fallback={<AuthFormSkeleton fields={2} />}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
