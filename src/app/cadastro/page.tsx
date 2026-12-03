import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthCard } from "@/components/auth/AuthCard/AuthCard";
import { AuthFormSkeleton } from "@/components/auth/AuthFormSkeleton/AuthFormSkeleton";
import { RegisterForm } from "@/components/auth/RegisterForm/RegisterForm";

export const metadata: Metadata = { title: "Criar conta" };

export default function RegisterPage() {
  return (
    <AuthCard title="Criar conta" text="Cadastre-se para comprar produtos, contratar serviços e alugar equipamentos.">
      <Suspense fallback={<AuthFormSkeleton fields={5} />}>
        <RegisterForm />
      </Suspense>
    </AuthCard>
  );
}
