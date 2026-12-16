import { CommandPalette } from "./command-palette";
import { Navbar } from "./Navbar";
import { RouteTransition } from "./route-transition";
import { ScrollProgress } from "./scroll-progress";
import { SiteEasterEggs } from "./site-easter-eggs";
import { SiteFooter } from "./site-footer";
import { SiteToastHost } from "./site-toast";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <SiteEasterEggs />
      <SiteToastHost />
      <CommandPalette />
      <Navbar />
      <main className="relative z-0 flex flex-1 flex-col pt-[4.5rem]">
        <RouteTransition>{children}</RouteTransition>
      </main>
      <SiteFooter />
    </>
  );
}
