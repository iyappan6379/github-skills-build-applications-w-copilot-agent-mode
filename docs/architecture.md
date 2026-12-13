# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Record your plan here before editing code.

- Presentation tier decision: Keep routes and component presentation in React; use `src/api/client.ts` for relative `/api` requests and render explicit loading, empty, success, and accessible error states.
- Logic tier decision: Put HTTP parsing and status handling in Express routes and domain calculations in explicit service functions, leaving Mongoose validation to the models.
- Data tier decision: Define required Mongoose schemas for users, teams, activities, and workouts, then seed stable demo data with upserts without clearing unrelated records.
- Activity tracking approach: Validate Mongoose IDs and existing references in the service, reject malformed or missing references with 4xx, compute points and set `occurredAt`, and expose list/create endpoints.
- Team management approach: Validate a required team name and mascot, default members to an empty array, and create/list teams while preserving member IDs.
- Leaderboard approach: Aggregate activity points by team in the service, sort descending, and assign a 1-based rank to each team entry.
- Workout suggestions approach: Resolve the seeded user by email, match suggestions to their goal or recent activity type, and include an explanatory reason or return 404 for an unknown email.

## Test plan

Record the commands you run and what each failure means.

- Data-tier command: `npm run test:data --prefix octofit-tracker/backend` — Currently 4 of 5 tests fail because required Mongoose fields and seed behavior are incomplete; 1 seed/sentinel test passes.
- API command: `npm run test:api --prefix octofit-tracker/backend` — Currently all 4 API contract tests fail because activities, teams, leaderboard, and workout suggestion behavior are not implemented.
- Frontend command: `npm test --prefix octofit-tracker/frontend` — Currently all 15 presentation contract tests fail because the starter UI does not yet meet the loading, data, empty, error, and API-client behavior.
- Backend build command: `npm run build --prefix octofit-tracker/backend` — Run after the data and API tiers to catch TypeScript errors without implementing later tiers.
- Frontend build command: `npm run build --prefix octofit-tracker/frontend` — Run after the presentation tier to catch TypeScript and Vite build regressions.
