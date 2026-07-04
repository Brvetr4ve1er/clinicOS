"use client";

import * as React from "react";
import { AlertTriangle, X } from "lucide-react";

const STORAGE_KEY = "admin_demo_banner_dismissed";

export function DemoBanner() {
  const [dismissed, setDismissed] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    try {
      setDismissed(window.localStorage.getItem(STORAGE_KEY) === "1");
    } catch {
      // SSR or storage blocked — keep visible
    }
  }, []);

  if (!mounted || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  };

  return (
    <div className="px-4 md:px-6 lg:px-8 pt-4">
      <div
        role="status"
        aria-label="Mode démo"
        className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 backdrop-blur-sm px-4 py-3 text-sm text-amber-900 shadow-soft"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-amber-100/80 text-amber-700"
        >
          <AlertTriangle className="h-4 w-4" />
        </span>
        <p className="flex-1 leading-tight">
          <span className="font-semibold">Mode démo</span>
          <span className="text-amber-800/80">
            {" "}— données fictives. Aucune action n'affecte de vraies données.
          </span>
        </p>
        <button
          type="button"
          onClick={handleDismiss}
          className="shrink-0 rounded-lg p-1.5 text-amber-700 hover:bg-amber-100/80 hover:text-amber-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          aria-label="Masquer le bandeau"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
