# Frontend Implementation Guide

This guide documents the public frontend architecture and the conventions for contributing to `frontend/`. Local coding-agent instructions are stored in ignored `AGENTS.md` files and are not required to use this guide.

## Application layout

| Location | Responsibility |
| --- | --- |
| `src/app/` | App entry, providers, route composition, and global styles |
| `src/pages/` | Route-level page composition |
| `src/features/<feature>/` | Focused workflows such as catalog, account, cart, favorites, auth, and management |
| `src/components/common/` | Reusable controls and display elements |
| `src/layouts/` | Shared storefront header and footer |
| `src/hooks/` | Reusable feature behavior and typed Redux hooks |
| `src/store/api/` | API adapters using the shared HTTP client |
| `src/store/thunks/` | Redux Toolkit async operations |
| `src/store/slices/` | Client and server state reducers |
| `src/store/selectors/` | Typed, reusable state selection |
| `src/@types/` | Ambient shared domain contracts |
| `src/services/` | Shared HTTP client and low-level services |

## Data flow

Server requests go through the shared `src/services/http/api-client.ts`, a feature API adapter, Redux Toolkit thunk, slice/selector, reusable hook, and finally the UI. Components do not call Axios or `fetch` directly. Cache products by normalized query so different searches and filters remain independent.

Use TypeScript for new code. Keep business rules in hooks/services and keep presentation components driven by typed props. Check `src/components/common/` before adding a shared control or display element.

## Routes, UI, and accessibility

Add route pages with `React.lazy` and `Suspense` in `src/app/App.jsx`. Keep loading, empty, error, and successful states visible. Use semantic HTML, associated labels, keyboard-friendly controls, focus indicators, descriptive image alt text, and live status messages. Keep layouts responsive and reuse existing Tailwind styles and shared notifications.

Treat server-owned prices, inventory, user roles, order status, and payment state as authoritative. Keep browser storage limited to non-sensitive preferences, cart drafts, and favorites; never store passwords or access tokens there.

## Local commands

Run from the repository root after installing workspace dependencies:

```bash
npm run dev:frontend
npm run build --workspace @gadget-galaxy/frontend
```

The frontend normally serves at `http://localhost:3000` and calls the API at `http://localhost:3001/api`. Configure client environment variables using `frontend/.env.example` when available; never commit local `.env` files.
