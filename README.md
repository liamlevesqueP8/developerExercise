# Goals Workspace — pair build

A small React app for the Senior Frontend pair-programming session. The
foundation is already in place: a design system, a typed API client, a mock
API with seed data, and two example components showing our patterns. You'll
build on top of it.

> **You will not finish everything, and that's expected.** We're evaluating how
> you prioritize, sequence, and ship a high-quality slice — not how much you
> complete. Use your normal editor and AI tools, and think out loud.

## How the session runs (~2 hours)

- **First ~hour:** you build, pairing with your interviewer. Treat them as a
  teammate — ask questions anytime.
- **Around the 1-hour mark:** a couple of colleagues join. You'll give a short
  walkthrough of what you built, they'll ask questions and review the code with
  you, and you may make a small change together.
- **Last few minutes:** your questions for us.

There's no expectation of a "finished" product — a focused, high-quality slice
plus clear reasoning is exactly what we're looking for.

## Getting started

```bash
npm install
npm run dev
```

The app opens at http://localhost:5173. The API is mocked in the browser with
[MSW](https://mswjs.io/), so requests appear in the Network tab and have
realistic latency. A page reload re-seeds the data.

If `public/mockServiceWorker.js` is missing for any reason, run:

```bash
npx msw init public/ --save
```

## What's already here

```
src/
  api/
    types.ts      # Goal, Owner, Client, and request/response types
    client.ts     # typed wrappers for every endpoint (use these)
  features/goals/
    queries/goal-queries.ts          # query-key factory + example list query
    components/GoalStatusBadge.tsx    # example design-system component
    components/GoalsTable.tsx         # example: list query + Mantine table + skeleton
  mocks/          # MSW handlers + in-memory db + seed (you can ignore this)
  theme.ts        # house style
  App.tsx         # app shell
```

- **Design system:** [Mantine v7](https://mantine.dev/) is installed and themed.
  Build with its components (`Table`, `Drawer`, `Modal`, `Select`, `TextInput`,
  `Badge`, `Skeleton`, `Checkbox`, etc.). Icons via `@tabler/icons-react`.
- **Data:** [TanStack Query v5](https://tanstack.com/query/latest) is wired up,
  devtools included. Use `goalKeys` for consistent cache keys.

## The API

Base path `/api`. The list endpoint supports server-side filtering, sorting,
and pagination — it's up to you to decide what to handle where.

| Method | Endpoint | Notes |
| --- | --- | --- |
| GET | `/api/goals?status=&search=&sort=&page=&pageSize=` | Paginated: `{ data, total, page, pageSize }`. `sort` is one of `title`, `-title`, `dueDate`, `-dueDate`, `progress`, `-progress`. |
| GET | `/api/goals/:id` | Returns a `Goal` (with `ownerId` / `clientId`, not expanded). |
| POST | `/api/goals` | Create. Body = `CreateGoalInput`. |
| PATCH | `/api/goals/:id` | Partial update. Body = `UpdateGoalInput`. |
| DELETE | `/api/goals/:id` | Delete. |
| POST | `/api/goals/bulk-status` | Body = `{ ids: string[], status }`. |
| GET | `/api/owners` | `Owner[]` (`id`, `name`, `avatarUrl`). |
| GET | `/api/clients` | `Client[]` (`id`, `name`). |

## The task

Build a **Goals management workspace**:

1. **Goals table** — title, status (badge), priority, owner (name + avatar),
   client, due date, progress. With loading skeletons, empty state, error state.
2. **Search + filter** by title and status (priority filter is a bonus).
3. **Sort** by due date, progress, or title.
4. **Goal detail** — a drawer/panel on row click showing the full goal plus its
   owner and client (composed from the other endpoints).
5. **Create goal** — a modal form with validation; the list reflects it on save.
6. **Inline status change** — change status from the row; the UI updates
   immediately and recovers gracefully if the API call fails.
7. **Delete goal** — with confirmation; the list updates.
8. **Bulk status change** — select multiple goals and update them together.
9. **Polish** — responsive, accessible (keyboard + screen reader), consistent
   use of the design system.

Start by telling us your plan: what you'll build first, and what you'll cut.

## Design reference

`docs/goals-workspace-design-reference.png` shows roughly the look we're going
for. Treat it as direction, not a pixel-perfect spec — match the level of
polish, not every detail.

![Goals Workspace design reference](docs/goals-workspace-design-reference.png)
