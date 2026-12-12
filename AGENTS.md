<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- The homepage visual system is shared site-wide via `.nr-site` on the root <main> (selectors `:is(.nr-home,.nr-site)`); scroll snapping stays `.nr-home`-only. Why: user wants every page to match the homepage.
- Use native document scrolling on the homepage with proximity snapping, smooth anchors, and reduced-motion overrides; Lenis remains on other pages to avoid competing scroll engines.
- Keep the process story in a browser-safe component driven by IntersectionObserver, with every phase readable without animation.
- Import downloaded homepage photography through generated asset pointers; use each pointer's URL to keep media delivery stable without repository binaries.
