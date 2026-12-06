"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <AlertTriangle className="h-10 w-10 text-accent" aria-hidden="true" />
      <h1 className="mt-4 font-heading text-2xl font-bold text-foreground">
        Something went wrong
      </h1>
      <p className="mt-2 text-sm text-secondary">
        An unexpected error occurred while rendering this view. You can retry or
        return to the home page.
      </p>
      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Try again</span>
        </button>
        <Link
          href="/"
          className="inline-flex items-center rounded-md border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-foreground hover:border-accent"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
