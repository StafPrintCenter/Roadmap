import type { ReactNode } from "react";
import { PageHeader, PageFooter, CookieConsent } from "./";

export function PageShell({ children }: { children: ReactNode }) {

  return (
    <div className="min-h-screen flex flex-col">
      <PageHeader />
      <main className="flex-1 pt-16 md:pt-20">{children}</main>
      <PageFooter />

      <CookieConsent />
    </div>
  );
}