"use client";

import type { ReactNode } from "react";
import { LanguageProvider } from "@/lib/language-context";
import { AuthProvider } from "@/lib/auth-context";
import { StoreProvider } from "@/lib/store-context";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <StoreProvider>
        <AuthProvider>{children}</AuthProvider>
      </StoreProvider>
    </LanguageProvider>
  );
}
