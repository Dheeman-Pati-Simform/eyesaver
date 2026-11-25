# Contributing to EyeSaver

Thanks for helping improve EyeSaver. Contributions follow a spec-driven process.

## Getting Started

**Requirements:** Node.js 20.x LTS and npm 10.x.

```bash

npm install

```

Run the app:

```bash

npm run dev          # Vite dev server (extension popup)
npm run build        # Build Chrome extension → dist/
npm run dev:pwa      # Vite dev server (PWA)
npm run build:pwa    # Build PWA → dist-pwa/
npm run preview:pwa  # Preview PWA production build
npm test             # Run unit tests
npm run test:watch   # Run unit tests in watch mode

```

## Development Workflow

1. Create a feature branch before making changes. Spec Kit's `speckit.specify` prompt creates the next sequential branch and spec directory.
2. Write `spec.md` for the feature and get it approved before creating tasks.
3. Run plan, then tasks, then implement — the Full SDD Cycle.
4. Make atomic commits that describe the "why".
5. Manually validate changes against the spec's acceptance scenarios before merging.

## Submitting a Pull Request

- Keep the change to one feature.
- Describe the "why" in the PR description.
- Add a constitution compliance check.
- Verify UI changes manually against the spec's acceptance scenarios.
