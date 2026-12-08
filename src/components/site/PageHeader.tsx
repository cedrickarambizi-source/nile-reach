import type { ReactNode } from "react";

/** Shared editorial masthead: generous white space, Horizon Navy type and one quiet eyebrow. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  /** Retained for call-site compatibility. */
  scene?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-mist bg-paper pb-16 pt-[136px] text-horizon md:pb-24 md:pt-[176px] print:pb-6 print:pt-8">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.12em] text-slate">{eyebrow}</p>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
          <h1 className="text-balance text-[44px] font-medium leading-[0.98] tracking-[-0.04em] text-horizon md:text-[64px] lg:text-[76px] print:text-4xl">
            {title}
          </h1>
          {intro && <p className="max-w-xl text-lg leading-relaxed text-slate md:text-xl print:text-base">{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
