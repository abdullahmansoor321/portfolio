# Abdullah Mansoor · abdullah.dev

An evolution of the original single-page portfolio. Next.js App Router renders the homepage and seven project routes at build time. React handles the project and skill selectors, workflow diagrams, dialogs and the animated scene. TypeScript checks content and configuration. The site uses CSS and inline SVG for motion, local variable fonts and responsive WebP artwork.

## Run and verify

Use Node 22.23 or newer and npm. The development machine used Node 26 and npm 11.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
```

Use the Next.js hosting preset. No secrets, database or remote APIs are required for the portfolio.

After a production build, install Chromium with `npx playwright install chromium` or set `CHROME=1` to use an installed Google Chrome. Run `npm test` for production routes and `npm test -- --fixtures` to build a disposable preview configuration. Tests use local ports 3201 and 3202. They check controls, layout, keyboard, touch, reduced motion, selected WCAG rules and deployment cases. Performance entries are local lab observations.

## Content

- Edit `src/data/profile.ts` for the contact links, employment and education. Update the matching introduction in `src/components/About.tsx` when the current role changes. The public copy in `public/resume.pdf` omits the phone number. Review links and personal details before replacing it.
- Project metadata, role descriptions and design decisions live in `src/data/projects.ts`. IDs define the URLs. Add a matching five-step example to `src/data/paths.ts`. The project walkthroughs are illustrative explanations of source behavior. The skills explorer in `src/components/Skills.tsx` connects capabilities to selected case studies.
- Keep the local images in `public/projects`. Each preview has a full-size WebP (1848 pixels wide) and a `-small.webp` variant (850 pixels wide). Maintain their 1320 by 850 aspect ratio, credit and alternative text.
- The skyline scene was illustrated from the original avatar. Its small and large WebPs share a 2:1 composition. The SVG effects in `Scene.tsx` align to the large image coordinates. Motion pauses offscreen and respects reduced motion.

## Live projects

Edit the matching entry in **src/data/projects.ts** and rebuild. A single deployment URL enables **Live site** on that project's page.

```ts
deploymentUrl: "https://app.example.org/",
previewUrl: null,
previewMode: "external",
```

Use external mode for authenticated apps, third-party services and unknown frame permissions. The site opens a new tab. Removing the deployment URL disables all live controls and keeps the local preview. URLs must use HTTPS without credentials. Never put secrets or access tokens in URLs.

For an embeddable public route, set `previewMode` to `"embed"`. Optionally set `previewUrl` to a separate public demo. When omitted the deployment itself must support embedding. The browser creates a frame only on request. Its sandbox permits scripts only, uses an opaque origin, sends no referrer and grants no form or popup permissions. The demo must work without authentication or private data. Check the destination's framing policy and public asset access. Use external mode when incompatible.

After the frame has rendered, send a message to the **actual portfolio origin** from the public preview document.

```js
window.parent.postMessage("preview:ready", "https://portfolio.example.org")
```

The parent checks the message against the frame's window. Cross-origin load events are insufficient to prove success. The frame stays hidden until ready and is removed on failure, timeout (10 seconds), cancellation or Escape with focus in the parent. The local image and external link remain available throughout.

## Project sources

Repository snapshots from the seven default branches. UI captures use isolated sample data. Editorial dashboard numbers belong to the demo interface. No live metrics or generated AI reports are claimed.

| Repository | Commit | Preview |
| --- | --- | --- |
| HRMS | c2f9299 | Reconstruction from EmployeeList and admin navigation |
| Bindery | 3fe179d | Reconstruction from Sidebar, document view and theme |
| Incident-DNA | bd3949e | Local dashboard from main.py with fixture incidents |
| ActorDB | f80f958 | Architecture drawn from the collaborative indexing and playback code |
| Content-Flow-CMS | a38e98c | Local Layout and Dashboard with a fixture account |
| Cipher-Chat | 136b8a3 | Local ChatPage with sample messages and socket stub |
| Task-Tracker-Lite | abcc565 | Local dashboard with sample tasks and mocked API responses |
