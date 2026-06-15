import type {
  BulkStatusInput,
  Client,
  CreateGoalInput,
  Goal,
  GoalListParams,
  Owner,
  Paginated,
  UpdateGoalInput,
} from './types';

/**
 * Typed wrapper around the (mocked) Goals HTTP API.
 *
 * These are the endpoints available to you. The server already supports
 * filtering, sorting and pagination on the list endpoint — it is up to you
 * to decide what to do on the client vs. let the server handle.
 *
 * All calls go through `fetch`, so requests show up in the Network tab.
 */

const BASE = '/api';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`API ${res.status} ${res.statusText}: ${body}`);
  }
  return res.json() as Promise<T>;
}

function toQuery(params: GoalListParams): string {
  const sp = new URLSearchParams();
  if (params.status) sp.set('status', params.status);
  if (params.search) sp.set('search', params.search);
  if (params.sort) sp.set('sort', params.sort);
  if (params.page != null) sp.set('page', String(params.page));
  if (params.pageSize != null) sp.set('pageSize', String(params.pageSize));
  const q = sp.toString();
  return q ? `?${q}` : '';
}

export const api = {
  listGoals: (params: GoalListParams = {}): Promise<Paginated<Goal>> =>
    request(`/goals${toQuery(params)}`),

  getGoal: (id: string): Promise<Goal> => request(`/goals/${id}`),

  createGoal: (input: CreateGoalInput): Promise<Goal> =>
    request(`/goals`, { method: 'POST', body: JSON.stringify(input) }),

  updateGoal: (id: string, input: UpdateGoalInput): Promise<Goal> =>
    request(`/goals/${id}`, { method: 'PATCH', body: JSON.stringify(input) }),

  deleteGoal: (id: string): Promise<{ id: string }> =>
    request(`/goals/${id}`, { method: 'DELETE' }),

  bulkUpdateStatus: (input: BulkStatusInput): Promise<{ updated: number }> =>
    request(`/goals/bulk-status`, { method: 'POST', body: JSON.stringify(input) }),

  listOwners: (): Promise<Owner[]> => request(`/owners`),

  listClients: (): Promise<Client[]> => request(`/clients`),
};
