import { delay, http, HttpResponse } from 'msw';
import type {
  BulkStatusInput,
  CreateGoalInput,
  GoalListParams,
  GoalStatus,
  UpdateGoalInput,
} from '../api/types';
import { db } from './db';

// Tweak these knobs to change difficulty / set up the curveball.
const READ_LATENCY_MS = 500;
const WRITE_LATENCY_MS = 650;
// Set above 0 (e.g. 0.35) to make PATCH /goals/:id fail intermittently —
// useful for testing optimistic updates with rollback.
const PATCH_FAILURE_RATE = 0;

export const handlers = [
  http.get('/api/goals', async ({ request }) => {
    await delay(READ_LATENCY_MS);
    const url = new URL(request.url);
    const params: GoalListParams = {
      status: (url.searchParams.get('status') as GoalStatus) ?? undefined,
      search: url.searchParams.get('search') ?? undefined,
      sort: (url.searchParams.get('sort') as GoalListParams['sort']) ?? undefined,
      page: url.searchParams.get('page') ? Number(url.searchParams.get('page')) : undefined,
      pageSize: url.searchParams.get('pageSize')
        ? Number(url.searchParams.get('pageSize'))
        : undefined,
    };
    return HttpResponse.json(db.listGoals(params));
  }),

  http.get('/api/goals/:id', async ({ params }) => {
    await delay(READ_LATENCY_MS);
    const goal = db.getGoal(String(params.id));
    if (!goal) return new HttpResponse('Not found', { status: 404 });
    return HttpResponse.json(goal);
  }),

  http.post('/api/goals', async ({ request }) => {
    await delay(WRITE_LATENCY_MS);
    const input = (await request.json()) as CreateGoalInput;
    return HttpResponse.json(db.createGoal(input), { status: 201 });
  }),

  http.patch('/api/goals/:id', async ({ params, request }) => {
    await delay(WRITE_LATENCY_MS);
    if (Math.random() < PATCH_FAILURE_RATE) {
      return new HttpResponse('Simulated server error', { status: 500 });
    }
    const input = (await request.json()) as UpdateGoalInput;
    const goal = db.updateGoal(String(params.id), input);
    if (!goal) return new HttpResponse('Not found', { status: 404 });
    return HttpResponse.json(goal);
  }),

  http.delete('/api/goals/:id', async ({ params }) => {
    await delay(WRITE_LATENCY_MS);
    const ok = db.deleteGoal(String(params.id));
    if (!ok) return new HttpResponse('Not found', { status: 404 });
    return HttpResponse.json({ id: String(params.id) });
  }),

  http.post('/api/goals/bulk-status', async ({ request }) => {
    await delay(WRITE_LATENCY_MS);
    const input = (await request.json()) as BulkStatusInput;
    return HttpResponse.json({ updated: db.bulkUpdateStatus(input) });
  }),

  http.get('/api/owners', async () => {
    await delay(READ_LATENCY_MS);
    return HttpResponse.json(db.listOwners());
  }),

  http.get('/api/clients', async () => {
    await delay(READ_LATENCY_MS);
    return HttpResponse.json(db.listClients());
  }),
];
