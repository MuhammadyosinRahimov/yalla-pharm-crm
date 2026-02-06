"use client";

import { ThemeProvider } from "next-themes";
import { QueryProvider } from "./query-provider";
import { Toaster } from "@/components/ui/toaster";
import { AuthGuard } from "@/features/auth";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="theme"
    >
      <QueryProvider>
        <AuthGuard>
          {children}
        </AuthGuard>
        <Toaster />
      </QueryProvider>
    </ThemeProvider>
  );
}
