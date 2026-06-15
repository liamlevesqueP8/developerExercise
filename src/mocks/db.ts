import type {
  BulkStatusInput,
  CreateGoalInput,
  Goal,
  GoalListParams,
  Paginated,
  UpdateGoalInput,
} from '../api/types';
import { seedData } from './seed';

// In-memory store. Mutations persist for the lifetime of the page session
// (a reload re-seeds), so invalidation/refetch genuinely reflects writes.
let goals: Goal[] = structuredClone(seedData.goals);
const owners = structuredClone(seedData.owners);
const clients = structuredClone(seedData.clients);

let idCounter = goals.length + 1;

function sortGoals(list: Goal[], sort: GoalListParams['sort']): Goal[] {
  if (!sort) return list;
  const desc = sort.startsWith('-');
  const key = (desc ? sort.slice(1) : sort) as 'title' | 'dueDate' | 'progress';
  const sorted = [...list].sort((a, b) => {
    if (key === 'progress') return a.progress - b.progress;
    return String(a[key]).localeCompare(String(b[key]));
  });
  return desc ? sorted.reverse() : sorted;
}

export const db = {
  listGoals(params: GoalListParams): Paginated<Goal> {
    let result = [...goals];

    if (params.status) {
      result = result.filter((g) => g.status === params.status);
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      result = result.filter((g) => g.title.toLowerCase().includes(q));
    }

    result = sortGoals(result, params.sort);

    const total = result.length;
    const page = params.page ?? 1;
    const pageSize = params.pageSize ?? 25;
    const start = (page - 1) * pageSize;
    const data = result.slice(start, start + pageSize);

    return { data, total, page, pageSize };
  },

  getGoal(id: string): Goal | undefined {
    return goals.find((g) => g.id === id);
  },

  createGoal(input: CreateGoalInput): Goal {
    const now = new Date().toISOString();
    const goal: Goal = {
      ...input,
      id: `g${idCounter++}`,
      progress: 0,
      createdAt: now,
      updatedAt: now,
    };
    goals = [goal, ...goals];
    return goal;
  },

  updateGoal(id: string, input: UpdateGoalInput): Goal | undefined {
    const goal = goals.find((g) => g.id === id);
    if (!goal) return undefined;
    Object.assign(goal, input, { updatedAt: new Date().toISOString() });
    return goal;
  },

  deleteGoal(id: string): boolean {
    const before = goals.length;
    goals = goals.filter((g) => g.id !== id);
    return goals.length < before;
  },

  bulkUpdateStatus(input: BulkStatusInput): number {
    let updated = 0;
    const idSet = new Set(input.ids);
    for (const goal of goals) {
      if (idSet.has(goal.id)) {
        goal.status = input.status;
        goal.updatedAt = new Date().toISOString();
        updated++;
      }
    }
    return updated;
  },

  listOwners: () => owners,
  listClients: () => clients,
};
