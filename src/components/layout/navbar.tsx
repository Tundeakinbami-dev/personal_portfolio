"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X, ArrowUpRight, FileDown } from "lucide-react";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Expertise", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Architecture", href: "/#architecture" },
  { label: "CAD Design", href: "/#cad" },
  { label: "Experience", href: "/#experience" },
  { label: "Insights", href: "/insights" },
];

const emptySubscribe = () => () => {};

export function Navbar() {
  const [openForPath, setOpenForPath] = React.useState<string | null>(null);
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const mobileOpen = openForPath === pathname;

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Circular brand monogram inspired by modern editorial portfolios */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-foreground"
          aria-label={`${profileData.name} home`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-heading text-sm font-extrabold tracking-tight text-white shadow-sm transition-transform group-hover:scale-105">
            BA
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-heading text-sm font-bold tracking-tight text-foreground sm:text-base">
              {profileData.shortName}
            </span>
            <span className="hidden font-mono text-[10px] tracking-wider uppercase text-muted sm:block">
              Software · Applied AI · CAD
            </span>
          </div>
        </Link>

        {/* Pill navigation bar inspired by modern product portfolios */}
        <nav
          className="hidden items-center gap-0.5 rounded-full border border-border-subtle bg-background/90 px-2 py-1 lg:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const isActive =
              item.href.startsWith("/") &&
              !item.href.startsWith("/#") &&
              pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                  isActive
                    ? "bg-accent text-white"
                    : "text-secondary hover:bg-surface hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-background text-secondary transition-colors hover:border-accent hover:text-foreground"
            aria-label={
              mounted && resolvedTheme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/resume"
            className="hidden items-center gap-1.5 rounded-full border border-border-subtle bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-accent sm:inline-flex"
          >
            <FileDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <Link
            href="/#contact"
            className="hidden items-center gap-1 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-background text-foreground lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border-subtle bg-surface px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpenForPath(null)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-secondary transition-colors hover:bg-elevated hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-wrap gap-2 border-t border-border-subtle pt-3">
              <Link
                href="/resume"
                onClick={() => setOpenForPath(null)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border-subtle bg-elevated px-3 py-2 text-xs font-semibold text-foreground"
              >
                <FileDown className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Resume
              </Link>
              <Link
                href="/#contact"
                onClick={() => setOpenForPath(null)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-accent px-3 py-2 text-xs font-semibold text-white"
              >
                Contact
              </Link>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
