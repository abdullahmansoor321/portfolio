# Abdullah Mansoor

Static engineering portfolio with seven case studies. Astro builds the routes from TypeScript at compile time. This keeps project content readable without hydration and avoids a running application server. A plain Vite site would need separate page generation, while a server framework adds little for these read-only pages. CSS handles motion and native view transitions. Small scripts enhance controls, previews and the local clock.

## Local development

Use Node 22.23.4 or newer and npm. Development and verification used Node 26.15.

```sh
npm ci
npm run dev
npm run check
npm run format:check
npm run build
npm run preview
```

Deploy the contents of `dist/` at the site root. Set the hosting preset to Astro, build command to `npm run build` and output to `dist` if the host retains an old Next.js override. There are no application secrets, external fonts or runtime API requirements.

After building, run `npx playwright install chromium` and `npm test`. To use installed Chrome instead, set `CHROME=1` in the environment before testing. The tests serve the built pages locally and build an isolated copy in ignored `test-results/` for the deployment scenarios. They exercise responsive layouts, keyboard and touch controls, reduced motion, image loading, sample axe checks, popup behavior and sandboxed preview failures. Performance entries from local Chrome are diagnostics, not field measurements.

## Editing

- `src/data/profile.ts` holds identity, verified links, education and employment. The timeline in `src/pages/index.astro` shows months from January 2024 through the December 2026 review. Update the period and labels there when extending the range.
- `public/resume.pdf` is the public copy with the phone number removed. Review future replacements for sensitive content and embedded links. The supplied CV includes CineBook. The site features Incident DNA in the requested selection.
- `src/data/projects.ts` holds repository links, contribution summaries, engineering decisions, technology lists and preview configuration. IDs define permanent routes. Keep project-specific distinctions such as the collaborative ActorDB attribution.
- `public/projects/{image}.webp` and `{image}-small.webp` use widths of 1848 and 850 pixels at a 1320 by 850 aspect ratio. Update the credit and alt text alongside the files. All previews remain local even with a live URL.
- `tools/forms.html` contains the parametric line drawings. Run `node tools/forms.mjs` with Playwright installed to render responsive WebP variants offline. The tools are excluded from the published site.

## Enabling a deployment

Change only the matching object in `src/data/projects.ts`, then rebuild.

```ts
deploymentUrl: "https://app.example.org/",
previewUrl: null,
previewMode: "external",
```

A single HTTPS deployment URL enables **Live site** in a new tab. Use this mode for authentication, unknown embedding rules and third-party sites. Set the URL back to `null` to remove both the link and any live preview. URL validation rejects embedded credentials and non-HTTPS protocols. Never include tokens in URLs.

To opt into embedding, set `previewMode` to `"embed"` and optionally set `previewUrl` to a dedicated public HTTPS route. Without that override, the deployment itself must be preview-ready. The public document must allow framing by the portfolio and work with only `sandbox="allow-scripts"` and no referrer. It gets an opaque origin, no form or popup permissions, and must work without account state. Check the app’s CSP, frame policy and any required public asset CORS settings. Keep restrictive policies intact and choose external mode when incompatible.

After public content has rendered, the framed page must signal readiness to the **actual portfolio origin**, for example:

```js
window.parent.postMessage("preview:ready", "https://portfolio.example.org")
```

The portfolio waits for a click to create the frame and verifies the message source against that frame. A load event cannot confirm that a cross-origin document rendered. The frame stays hidden until the ready message and is removed on error, cancellation or a 10-second timeout. The local preview and external link remain available. Close with the button or Escape when the parent has focus.

## Source notes

Default branch snapshots used for the public case studies. All sample identities, conversations and incidents are fixtures. Dashboard numbers in ContentFlow belong to the source UI and are not project outcomes.

| Repository | Revision | Presentation |
| --- | --- | --- |
| Bindery | 3fe179d | Reconstructed from Sidebar, page view and theme tokens |
| Incident-DNA | bd3949e | Dashboard from main.py with local simulated API responses |
| HRMS | c2f9299 | Reconstructed from EmployeeList and admin navigation |
| ActorDB | f80f958 | Indexing and playback diagram based on actordb/main.py and app.py |
| Content-Flow-CMS | a38e98c | Local Layout and Dashboard with a mock user |
| Cipher-Chat | 136b8a3 | Local ChatPage with fixture store, messages and socket stub |
| Task-Tracker-Lite | abcc565 | Local dashboard with mocked authentication, task and statistics responses |
