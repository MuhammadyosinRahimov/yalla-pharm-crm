"use client";

import { useEffect } from "react";
import { ErrorFallback } from "@/components/feedback";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <ErrorFallback
        error={error}
        reset={reset}
        title="Произошла ошибка"
        description="Что-то пошло не так. Пожалуйста, попробуйте перезагрузить страницу."
      />
    </div>
  );
}
