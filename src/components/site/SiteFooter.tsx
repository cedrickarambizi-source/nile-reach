import { Link } from "@tanstack/react-router";
import { NileReachMark } from "./NileReachLogo";
import { BUSINESS } from "@/lib/seo";

const groups = [
  {
    title: "Practices",
    links: [
      { to: "/services", label: "Digital Transformation" },
      { to: "/services", label: "AI & Automation" },
      { to: "/services", label: "Growth Marketing" },
      { to: "/services", label: "Web & Software" },
      { to: "/services", label: "Data & Analytics" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/team", label: "Team" },
      { to: "/careers", label: "Careers" },
      { to: "/work", label: "Work" },
    ],
  },
  {
    title: "Resources",
    links: [
      { to: "/industries", label: "Industries" },
      { to: "/case-studies", label: "Case studies" },
      { to: "/insights", label: "Insights" },
      { to: "/pricing", label: "Pricing" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-mist bg-paper text-horizon print:hidden">
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:py-24">
        <div className="on-dark flex flex-col justify-between gap-8 rounded-lg bg-horizon p-8 md:flex-row md:items-end md:p-12">
          <div>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.12em] text-primary-foreground/60">Your next stage of growth</p>
            <h2 className="max-w-2xl text-[36px] font-medium leading-[1.02] tracking-[-0.038em] text-primary-foreground md:text-[48px]">
              Build the system your business is ready for.
            </h2>
          </div>
          <Link to="/contact" className="inline-flex shrink-0 items-center gap-8 rounded-lg bg-signal px-5 py-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            Schedule a call <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-10 py-16 md:grid-cols-5 md:py-20">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="aurora-mark grid size-9 shrink-0 place-items-center rounded-lg p-1.5 text-primary-foreground">
                <NileReachMark className="h-full w-full" />
              </span>
              <span className="text-base font-semibold tracking-[-0.03em]">Nile Reach</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate">
              Digital transformation, AI automation and growth infrastructure. Founded in Kigali, 2023.
            </p>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <p className="mb-4 text-sm font-medium text-horizon">{g.title}</p>
              <ul className="space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-slate underline-offset-4 transition-colors hover:text-signal hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="mb-4 text-sm font-medium text-horizon">Contact</p>
            <ul className="space-y-2.5 text-sm text-slate">
              <li><a href={`mailto:${BUSINESS.email}`} className="transition-colors hover:text-signal">{BUSINESS.email}</a></li>
              <li><a href={BUSINESS.phoneHref} className="transition-colors hover:text-signal">{BUSINESS.phone}</a></li>
              <li>{BUSINESS.addressLine}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-mist pt-6 text-[12px] text-slate">
          <p>© {new Date().getFullYear()} Nile Reach Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-signal">Privacy</Link>
            <Link to="/terms" className="transition-colors hover:text-signal">Terms</Link>
            <Link to="/cookies" className="transition-colors hover:text-signal">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
