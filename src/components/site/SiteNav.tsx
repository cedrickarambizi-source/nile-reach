import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { NileReachMark } from "./NileReachLogo";
import { CommandPalette } from "./CommandPalette";

const primary = [
  { to: "/services", label: "Services" },
  { to: "/industries", label: "Industries" },
  { to: "/work", label: "Work" },
  { to: "/case-studies", label: "Case studies" },
  { to: "/about", label: "About" },
  { to: "/team", label: "Team" },
] as const;

const utility = [
  { to: "/insights", label: "Insights" },
  { to: "/careers", label: "Careers" },
  { to: "/pricing", label: "Pricing" },
] as const;

const IconSearch = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-[18px]" aria-hidden>
    <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-3.6-3.6" />
  </svg>
);

/** Aurora-inspired single navigation bar: quiet over the hero, paper white after scroll. */
export function SiteNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const overlay = pathname === "/" && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navColor = overlay ? "text-primary-foreground" : "text-horizon";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 print:hidden ${
        overlay ? "border-primary-foreground/20 bg-transparent" : "border-mist bg-paper"
      } ${navColor}`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between gap-6 px-5 md:px-8">
        <Link to="/" aria-label="Nile Reach home" className="flex shrink-0 items-center gap-3">
          <span className="aurora-mark grid size-9 place-items-center rounded-lg p-1.5 text-primary-foreground">
            <NileReachMark className="h-full w-full" />
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.03em]">Nile Reach</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {primary.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="relative py-2 text-[13px] font-medium after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100"
                  activeProps={{ className: "after:scale-x-100" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-lg transition-colors hover:bg-hailstone hover:text-horizon"
          >
            {IconSearch}
          </button>
          <Link
            to="/contact"
            className="hidden h-11 items-center gap-5 rounded-lg bg-signal px-4 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Schedule a call <span aria-hidden>→</span>
          </Link>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-lg lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span className="block space-y-[5px]">
              <span className={`block h-px w-6 bg-current transition-transform ${mobileOpen ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`block h-px w-6 bg-current transition-transform ${mobileOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-mist bg-paper px-5 pb-8 pt-2 text-horizon lg:hidden">
          <ul className="divide-y divide-mist">
            {[...primary, ...utility].map((item) => (
              <li key={item.label}>
                <Link to={item.to} onClick={() => setMobileOpen(false)} className="block py-3.5 text-[16px] font-medium">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-6 flex items-center justify-center rounded-lg bg-signal px-4 py-3.5 text-[14px] font-medium text-primary-foreground"
          >
            Schedule a call →
          </Link>
        </div>
      )}
    </header>
  );
}
