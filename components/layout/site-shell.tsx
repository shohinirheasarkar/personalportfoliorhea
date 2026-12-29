import { ChromeGate, ShellMain } from "./chrome-gate";
import { CommandPalette } from "./command-palette";
import { CursorGlow } from "./cursor-glow";
import { GridBackground } from "./grid-background";
import { Navbar } from "./Navbar";
import { RouteTransition } from "./route-transition";
import { ScrollProgress } from "./scroll-progress";
import { SiteEasterEggs } from "./site-easter-eggs";
import { SiteFooter } from "./site-footer";
import { SiteToastHost } from "./site-toast";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ChromeGate>
        <GridBackground />
        <CursorGlow />
        <ScrollProgress />
        <SiteEasterEggs />
        <SiteToastHost />
        <CommandPalette />
        <Navbar />
      </ChromeGate>
      <ShellMain>
        <RouteTransition>{children}</RouteTransition>
      </ShellMain>
      <ChromeGate>
        <SiteFooter />
      </ChromeGate>
    </>
  );
}
