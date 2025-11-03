# FSD React Template

Minimal, production-ready React + TypeScript template following Feature-Sliced Design.

## Tech Stack

- React 18, Vite, TypeScript
- Tailwind CSS
- React Router
- TanStack Query
- Axios

## Structure (FSD)

```
src/
├── app/          # Global settings, styles, providers, routing
├── pages/        # Page compositions
├── widgets/      # Standalone UI blocks
├── features/     # User-facing business logic
├── entities/     # Business entities
└── shared/       # Reusable utilities
```

## Getting Started

```bash
pnpm i
pnpm dev
```

## Conventions

- Each slice exposes a public API via `index.ts`
- No cross-imports between slices in the same layer
- Higher layers can import from lower, never reverse
- Named exports only; no default exports for components

## Customize

- Add new slices under `features/*` and `entities/*`
- Add shared UI components under `shared/ui/*`
- Configure API base URL via `VITE_API_URL`

## License

Use freely in your projects.
