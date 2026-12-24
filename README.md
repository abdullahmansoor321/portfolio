# Abdullah Mansoor’s portfolio

A GitHub-inspired profile with a résumé-aligned overview, interactive technology sculpture and seven project case studies.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Verify

```sh
npm run lint
npm run build
npm run start
```

With the production server running, use `PORTFOLIO_URL=http://localhost:3000 npm run test:browser` in a second terminal. The browser tests require Chrome.

## Content and visuals

- `src/data/profile.js` holds the profile, skills and experience.
- `src/data/projects.js` holds project descriptions, contributions, decisions and walkthroughs.
- `src/data/architectures.js` defines the components and connections in each hand-drawn system diagram.
- `src/data/deployments.js` accepts optional verified HTTPS deployment URLs by project ID.
- `public/resume.pdf` is the latest résumé export, with the phone number omitted.
- `public/abdullah-avatar.webp` is the optimized original portfolio illustration.

The case studies link to public repositories where available. ActorDB’s previously listed repository could not be verified as public. Its case study identifies the team contribution and shows the source as unavailable.

The technology sculpture uses CSS 3D transforms. Motion pauses offscreen and respects reduced-motion preferences. System diagrams use hand-lettered SVG paths and remain available as text captions and walkthroughs.
