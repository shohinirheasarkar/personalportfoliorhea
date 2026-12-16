"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { DropdownMenu } from "@/components/layout/DropdownMenu";
import { ThemeToggle } from "@/components/theme-toggle";
import { showSiteToast } from "@/lib/easter-eggs";
import { etcNav, etcNavHrefs, primaryNav, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function isPrimaryActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function isEtcActive(pathname: string) {
  return etcNavHrefs.some(
    (href) => pathname === href || pathname.startsWith(`${href}/`),
  );
}

function NavLink({
  href,
  label,
  isActive,
  onNavigate,
  className,
}: {
  href: string;
  label: string;
  isActive: boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "relative px-3.5 py-2 text-[17px] transition-colors",
        isActive
          ? "fx-nav-link-active font-medium text-foreground"
          : "text-foreground/75 hover:text-foreground",
        className,
      )}
    >
      {label}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const nameClickRef = useRef(0);
  const nameClickTimer = useRef<number | undefined>(undefined);
  const etcActive = isEtcActive(pathname);

  const onNameClick = () => {
    if (nameClickTimer.current !== undefined) {
      window.clearTimeout(nameClickTimer.current);
    }
    nameClickRef.current += 1;
    if (nameClickRef.current >= 3) {
      nameClickRef.current = 0;
      showSiteToast("You found the secret handshake. Explore with ⌘K!");
      return;
    }
    nameClickTimer.current = window.setTimeout(() => {
      nameClickRef.current = 0;
    }, 700);
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="/"
          onClick={onNameClick}
          aria-label={`${siteConfig.name}, home`}
          className="font-heading flex items-center gap-2 pt-1 text-xl text-foreground"
        >
          SRS
          <span
            aria-hidden
            className="mb-1 h-px w-7 -rotate-[38deg] bg-foreground/50"
          />
        </Link>

        <ul className="hidden items-center gap-2 md:flex">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                label={item.label}
                isActive={isPrimaryActive(pathname, item.href)}
              />
            </li>
          ))}
          <li>
            <DropdownMenu items={etcNav} isGroupActive={etcActive} align="end" />
          </li>
          <li>
            <ThemeToggle />
          </li>
        </ul>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle className="size-11" />
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center text-foreground"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="size-6" aria-hidden />
            ) : (
              <Menu className="size-6" aria-hidden />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="h-[calc(100dvh-4.5rem)] bg-background px-6 pt-6 md:hidden"
          >
            <ul className="space-y-1">
              {[...primaryNav, ...etcNav].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "font-heading block py-2.5 text-4xl text-foreground",
                      isPrimaryActive(pathname, item.href) && "text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
