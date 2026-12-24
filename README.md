# Abdullah Mansoor’s portfolio

A GitHub-inspired portfolio for software engineering work. The site presents a profile, technology stack, project case studies, experience and education.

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

With the production server running on port 3210, run `npm test` in another terminal. Set `PORTFOLIO_URL` to test a different address. The browser tests require Google Chrome and check desktop, tablet, mobile, project search, filtering, dialogs, deep links and accessibility.

## Content

- `src/data/profile.js` contains contact details, roles and education.
- `src/data/projects.js` contains project summaries, repositories, stacks and engineering decisions.
- `src/data/paths.js` contains the steps for each project walkthrough.
- `src/data/portfolio.js` adds project context and categories.
- `src/data/deployments.js` accepts optional HTTPS deployment URLs keyed by project ID. No live links are shown until a URL is configured.

Repository links point to public GitHub repositories. ActorDB has no verified public repository at its previously listed URL, so its case study marks the source unavailable.

## Implementation

Next.js prerenders the page. React handles navigation and project browsing. CSS provides responsive layouts, local variable fonts and reduced-motion support. The profile avatar is from the public GitHub profile of `abdullahmansoor321`.
