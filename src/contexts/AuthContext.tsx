"use client";

import { useRouter } from "next/navigation";
import { createContext, use, useCallback, useMemo } from "react";
import { setLocalStorage, useLocalStorage } from "@/hooks/useLocalStorage";
import { api, ApiError } from "@/services/api";
import type { User } from "@/types/api";
import { parseJson } from "@/utils/json";

const TOKEN_KEY = "ti.token";
const USER_KEY = "ti.user";

type Session = { token: string; user: User };
type RegisterInput = { name: string; email: string; password: string; phone?: string };

type AuthValue = {
  user: User | null | undefined;
  login: (email: string, password: string) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  logout: () => void;
  saveUser: (user: User) => void;
  request: <T>(path: string, init?: RequestInit) => Promise<T>;
};

const AuthContext = createContext<AuthValue | null>(null);

function saveSession({ token, user }: Session) {
  setLocalStorage(TOKEN_KEY, token);
  setLocalStorage(USER_KEY, JSON.stringify(user));
}

function clearSession() {
  setLocalStorage(TOKEN_KEY, null);
  setLocalStorage(USER_KEY, null);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useLocalStorage(TOKEN_KEY);
  const rawUser = useLocalStorage(USER_KEY);
  const user = useMemo(
    () => (token === undefined ? undefined : token ? parseJson<User | null>(rawUser, null) : null),
    [token, rawUser],
  );

  const request = useCallback(
    <T,>(path: string, init?: RequestInit) =>
      api<T>(path, { ...init, token }).catch((error: unknown) => {
        if (error instanceof ApiError && error.status === 401) clearSession();
        throw error;
      }),
    [token],
  );

  const value = useMemo<AuthValue>(
    () => ({
      user,
      request,
      saveUser: (next) => setLocalStorage(USER_KEY, JSON.stringify(next)),
      logout: () => {
        clearSession();
        router.push("/");
      },
      login: async (email, password) =>
        saveSession(await api<Session>("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) })),
      register: async (input) =>
        saveSession(await api<Session>("/api/auth/register", { method: "POST", body: JSON.stringify(input) })),
    }),
    [user, request, router],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

export const useAuth = () => use(AuthContext)!;
