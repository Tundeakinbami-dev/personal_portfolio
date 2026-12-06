"use client";

import * as React from "react";
import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
    >
      <Printer className="h-4 w-4 text-accent" aria-hidden="true" />
      <span>Print / Save PDF</span>
    </button>
  );
}
