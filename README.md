# Gadget Galaxy

Gadget Galaxy is being organized as a full-stack ecommerce application. The frontend follows the feature and shared-code layout used by the linked `fullstack-ts-starter`; the API is a NestJS application with feature modules.

## Instructions for every code change

The local `AGENTS.md` files contain coding-agent instructions and are intentionally excluded from GitHub. The public implementation guides are [Frontend](docs/roles/frontend.md) and [Backend](docs/roles/backend.md). The rules below summarize the shared implementation standard.

1. Keep components small and focused. A page coordinates a feature; it should not contain every form field, card, filter, and interaction. Extract meaningful child components when a component handles multiple UI responsibilities or becomes difficult to scan.
2. Reuse common UI. Before building a button, input, search field, select, modal, empty state, notification, or product card, check `frontend/src/components/common`. Extend a shared component through clear props when that keeps it useful across features. Do not duplicate nearly identical controls or styles across pages.
3. Organize by responsibility. Put route-level composition in `frontend/src/pages`, domain code in `frontend/src/features/<feature>`, shared UI in `frontend/src/components/common`, cross-feature layout in `frontend/src/layouts`, and API access in `frontend/src/services`.
4. Keep data and business rules out of presentational components. Use feature data modules, hooks, context/store, or service modules for those responsibilities. Components receive clear props and render UI.
5. Keep types close to their feature. Use TypeScript for new frontend and backend files. Define shared domain contracts in a feature `types` module and avoid `any` unless an external boundary makes it unavoidable.
6. Split route code. Load route pages with `React.lazy` and `Suspense` in `frontend/src/app/App.jsx`. Keep the fallback accessible and useful. Split especially large feature-only widgets when they add significant bundle weight.
7. Make interactions accessible. Use semantic HTML, labels, keyboard-operable controls, useful focus states, descriptive image alt text, and status announcements for feedback.
8. Keep visual behavior consistent. Reuse shared tokens and components; match spacing, control sizing, colors, error states, and responsive behavior across the storefront.
9. Keep secrets out of source control. Read configuration from environment variables, provide safe `.env.example` files, validate inputs at API boundaries, and never commit credentials.
10. Make ecommerce behavior explicit. Keep cart quantities, stock state, totals, and order state represented clearly. The browser is not a trusted source for prices or payment status; the API must validate these when checkout is implemented.
11. Preserve existing useful behavior while moving it into the structure. Update imports and links when files move. Keep legacy routes working with redirects when practical.
12. Update this README when the architecture, setup, or shared conventions change.

## Repository layout

```text
frontend/
  src/
    app/                 App shell, route composition, global styles, entry point
    assets/              Images and static frontend assets
    components/common/   Reusable controls and display components
    features/            Products, cart, favorites, auth, checkout, orders and their UI
    hooks/               Shared React hooks, including feature-facing and typed Redux hooks
    @types/              Ambient frontend domain contracts (no type imports required)
    layouts/             Storewide header and footer
    pages/               Route-level pages
    services/            HTTP client and API service modules
    store/               API adapters, thunks, slices, selectors, store, and Redux middleware
    utils/               Pure helpers
backend/
  src/
    config/              Environment and runtime configuration
    database/            Database setup and migrations
    modules/             NestJS domain modules and shared API infrastructure
```

Use the starter’s aliases (`@components`, `@features`, `@pages`, `@services`, `@utils`, `@constants`, `@assets`, `@hooks`, `@layouts`, and `@store`) where they make imports clearer. Keep relative imports when they are short and local.

## Current implementation status

- Frontend: React 18, TypeScript configuration, CRA with CRACO path aliases, Tailwind, feature folders, shared product card/search/select controls, lazy-loaded routes, and persistent local cart/favorites.
- Frontend state: Redux Toolkit store with typed dispatch/selector hooks in `src/hooks`; API adapters, product/cart/favorites/notification slices, selectors, and async thunks live under `src/store`. Product requests flow through the shared Axios client, store API adapter, thunk, slice, selector, and hook; cart and favorites persist through Redux store subscriptions. Shared domain contracts are ambient declarations in `src/@types`, so components and state modules do not import them. Keep API calls and reusable action orchestration out of design components.
- Notifications: shared Redux notification state and a responsive toast viewport support small red error, green success, and blue info messages. Backend exceptions use a consistent `notification` response object; rejected API thunks feed the common error toast.
- Product integration: the storefront, brand pages, and featured page share `useProducts`; product query results are cached separately in Redux by query. The NestJS catalog reads PostgreSQL, and product images are served from the frontend public folder.
- Product details: selecting a catalog card opens a detail dialog that requests `GET /products/:id` through its own Redux hook. Product records support an `images` gallery array with keyboard, arrow, and thumbnail navigation.
- Product reviews: customers can review products after an order containing them is delivered. Reviews are stored in PostgreSQL with a unique customer/product constraint; the API recalculates product ratings transactionally and the product detail dialog shows customer reviews. Product management cannot set review counts or ratings.
- Backend: NestJS API workspace with PostgreSQL users, products, categories, orders, and expiring manager invitations. Database migrations create and extend these records with schema synchronization disabled. Configure `DATABASE_URL`, a 32-character random `JWT_SECRET`, and admin credentials in `backend/.env`.
- Staff workspace: `/manage/overview`, `/manage/products`, `/manage/orders`, and `/manage/categories` provide separate responsive operations views without storefront chrome. Admins also get `/manage/team` for issuing single-use manager invitations that expire after seven days. The portal provides a copy link; email delivery needs an email provider. API role checks enforce these boundaries independently from the UI.
- Customer accounts: registration and sign-in use scrypt password hashes and 12-hour signed sessions in an HttpOnly cookie. Redux restores the current account from the API on page reload; passwords and tokens are not stored in browser storage. The API provisions the admin from `ADMIN_EMAIL` and `ADMIN_PASSWORD`; public signups always create customer accounts. At startup, the configured credentials synchronize to the existing first admin account, or create it if none exists.
- Orders: signed-in customers can submit delivery details. The API reads current prices and stock, reserves inventory transactionally, and creates an unpaid pending order. Staff can advance orders through processing, shipped, and delivered or cancel them; cancellation restores reserved stock.
- Existing product imagery and storefront pages are preserved. Older hash routes redirect to the cleaned routes.
- Storefront design: responsive midnight and cyan theme across home, catalog, brand collections, featured products, cart, favorites, authentication screens, navigation, and footer. Admin product imagery is currently entered as a URL; binary image upload and managed media storage are not included.
- Orders are not paid online. A payment provider, webhook verification, tax/shipping calculation, password recovery, staff session revocation, and production deployment hardening remain before this can be treated as a production ecommerce service. Customer order history shows order items, destination, and fulfillment status in the customer account.

## Run locally

Install workspace dependencies from the repository root:

```bash
npm install
```

Run both apps:

```bash
npm run dev
```

Or run one app at a time:

```bash
npm run dev:frontend
npm run dev:backend
```

The frontend runs at `http://localhost:3000`; the API runs at `http://localhost:3001/api`. Copy `backend/.env.example` to `backend/.env`, set PostgreSQL, `JWT_SECRET` (at least 32 random characters), `ADMIN_EMAIL`, and `ADMIN_PASSWORD` (at least 12 characters), then start the API. Sign in at `/#/login` using the configured admin email and password. Keep `backend/.env` private. Admins can issue manager invitation links from the workspace Team section; invitees set their own password. Migrations run at API startup with schema synchronization disabled. `GET /products` accepts `search`, repeated `brand`, `minPrice`, `maxPrice`, `minRating`, `inStock`, and `sort` query parameters. Frontend and backend environment settings are documented in their `.env.example` files.

Management API routes use bearer authentication or the HttpOnly session cookie. `POST /auth/register` creates a customer, `POST /auth/login` signs in, admin-only `POST /auth/manager-invitations` issues a staff invite, and `POST /auth/manager-invitations/accept` activates it. Product and category writes are available to admins and managers; customers can create and view their own orders while staff can view all orders and update fulfillment status. Order totals and stock reservations are calculated by the API. Swagger UI and the OpenAPI JSON are available at `http://localhost:3001/api/docs` and `http://localhost:3001/api/docs-json`.

## Build

```bash
npm run build
```

## Ecommerce roadmap

1. Add product/category entities, PostgreSQL migrations, catalog CRUD, and server-side filtering.
2. Add authentication, customer profiles, address book, and role-based admin access.
3. Implement validated cart and checkout APIs, inventory reservation, orders, and order history.
4. Integrate a selected payment provider with server-verified webhooks and idempotent payment handling.
5. Add shipping, tax, email notifications, admin product/order management, and production deployment configuration.
