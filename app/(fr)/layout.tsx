import * as React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header locale="fr" />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer locale="fr" />
      <WhatsAppButton locale="fr" />
    </div>
  );
}
