"use client";

import { usePathname } from "next/navigation";

/** Pages that draw their own full-page layout, without the site chrome. */
const BARE_ROUTES = new Set(["/"]);

export function useBareRoute() {
  return BARE_ROUTES.has(usePathname() ?? "");
}

/** Renders its children everywhere except on bare routes. */
export function ChromeGate({ children }: { children: React.ReactNode }) {
  return useBareRoute() ? null : <>{children}</>;
}

export function ShellMain({ children }: { children: React.ReactNode }) {
  const bare = useBareRoute();
  return (
    <main
      className={
        bare
          ? "relative z-0 flex flex-1 flex-col"
          : "relative z-0 flex flex-1 flex-col pt-[10rem] sm:pt-[11.5rem] md:pt-[12rem]"
      }
    >
      {children}
    </main>
  );
}
