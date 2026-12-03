"use client";

import { ErrorView } from "@/components/layout/ErrorView/ErrorView";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return <ErrorView onRetry={retry} />;
}
