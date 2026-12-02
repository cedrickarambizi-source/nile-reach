import { useEffect, useRef, useState } from "react";
import { process } from "@/lib/consulting";

export function ProcessStory() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(Number(entry.target.getAttribute("data-phase")));
      }
    }, { rootMargin: "-30% 0px -45% 0px", threshold: 0 });
    element.querySelectorAll("[data-phase]").forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={root} id="process" className="home-story">
      <div className="home-story-grid">
        <div className="home-story-sticky">
          <p className="home-kicker">How we work</p>
          <h2>Four phases, in this order, every time.</h2>
          <div className="home-phase-number" aria-hidden>{String(active + 1).padStart(2, "0")}<span>/ 04</span></div>
          <nav aria-label="Transformation phases" className="home-phase-nav">
            {process.map((step, i) => <a key={step.title} href={`#phase-${i + 1}`} aria-current={active === i ? "step" : undefined}><span>{String(i + 1).padStart(2, "0")}</span>{step.title}</a>)}
          </nav>
        </div>
        <div>
          {process.map((step, i) => <article key={step.title} id={`phase-${i + 1}`} data-phase={i} className="home-phase">
            <p className="home-kicker">Phase {String(i + 1).padStart(2, "0")}</p>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
            <ul>{step.outputs.map((output) => <li key={output}><span aria-hidden>↗</span>{output}</li>)}</ul>
          </article>)}
        </div>
      </div>
    </section>
  );
}
