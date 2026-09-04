import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportNileReachError } from "../lib/nilereach-error-reporting";
import { SiteNav } from "../components/site/SiteNav";
import { ThemeProvider } from "../components/site/theme";
import { SmoothScroll } from "../components/site/SmoothScroll";
import { SiteFooter } from "../components/site/SiteFooter";
import { SITE_URL, BUSINESS } from "../lib/seo";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-nile-dark px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow mb-4">Error 404</p>
        <h1 className="font-serif text-6xl text-nile-clay">Page not found</h1>
        <p className="mt-4 text-sm text-nile-clay/60">
          The current has carried this page elsewhere.
        </p>
        <Link
          to="/"
          className="inline-block mt-8 bg-nile-gold text-nile-dark px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportNileReachError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-nile-dark px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow mb-4">Something went wrong</p>
        <h1 className="font-serif text-4xl text-nile-clay">This page didn't load</h1>
        <p className="mt-4 text-sm text-nile-clay/60">
          Try again, or head back to steady ground.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="bg-nile-gold text-nile-dark px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
          >
            Try again
          </button>
          <a
            href="/"
            className="border border-white/15 text-nile-clay px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] hover:border-nile-gold hover:text-nile-gold transition-colors"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Nile Reach — AI-Powered Digital Growth Agency, Kigali" },
      {
        name: "description",
        content:
          "Nile Reach is a Kigali-based digital & AI marketing agency helping ambitious brands across Africa scale faster with SEO, paid media, automation, and design.",
      },
      { name: "author", content: "Nile Reach" },
      { property: "og:title", content: "Nile Reach — AI-Powered Digital Growth Agency, Kigali" },
      {
        property: "og:description",
        content:
          "Nile Reach is a Kigali-based digital & AI marketing agency helping ambitious brands across Africa scale faster with SEO, paid media, automation, and design.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Nile Reach — AI-Powered Digital Growth Agency, Kigali" },
      { name: "twitter:description", content: "Nile Reach is a Kigali-based digital & AI marketing agency helping ambitious brands across Africa scale faster with SEO, paid media, automation, and design." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/CIXySmq6NVPtxaCSZTCkXQ2dMEX2/social-images/social-1784828181479-8fe6e9db-8391-4287-8b7e-8f594235a979.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/CIXySmq6NVPtxaCSZTCkXQ2dMEX2/social-images/social-1784828181479-8fe6e9db-8391-4287-8b7e-8f594235a979.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&display=swap",
      },

    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfessionalService",
              "@id": `${SITE_URL}/#organization`,
              name: "Nile Reach",
              url: `${SITE_URL}/`,
              logo: `${SITE_URL}/logo.png`,
              image: `${SITE_URL}/logo.png`,
              description:
                "Nile Reach is a Kigali-based digital & AI marketing agency helping ambitious brands across Africa scale faster with SEO, paid media, automation, and design.",
              telephone: BUSINESS.phoneHref.replace("tel:", ""),
              email: BUSINESS.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: "Remera",
                addressLocality: BUSINESS.locality,
                addressCountry: BUSINESS.country,
              },
              areaServed: ["Rwanda", "East Africa"],
              priceRange: "$$",
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: "Nile Reach",
              url: `${SITE_URL}/`,
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ],
        }),
      },
    ],

  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
      <SmoothScroll />
      <div className="min-h-screen bg-white text-[#1A1A1A]">
        <SiteNav />
        <main>
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      </ThemeProvider>
    </QueryClientProvider>
  );
}


