const logoUrl = "/images/nile-reach-logo.png";

/**
 * Nile Reach brand mark — referenced from the public/images directory so
 * the URL stays stable across Vercel, GitHub Pages, and any other
 * production host without depending on Lovable's CDN.
 */
export function NileReachMark({ className = "size-6" }: { className?: string }) {
  return <img src={logoUrl} alt="Nile Reach" className={`${className} object-contain`} />;
}
