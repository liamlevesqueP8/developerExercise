import { useQuery } from '@tanstack/react-query';
import { api } from '../../../api/client';
import type { GoalListParams } from '../../../api/types';

/**
 * Query key factory — keep keys consistent so you can target them for
 * invalidation from your mutations.
 */
export const goalKeys = {
  all: ['goals'] as const,
  lists: () => [...goalKeys.all, 'list'] as const,
  list: (params: GoalListParams) => [...goalKeys.lists(), params] as const,
  details: () => [...goalKeys.all, 'detail'] as const,
  detail: (id: string) => [...goalKeys.details(), id] as const,
};

/**
 * Example list query. This is a starting point — extend it (or add mutation
 * hooks alongside it) as you build out the workspace.
 */
export function useGoalsQuery(params: GoalListParams = {}) {
  return useQuery({
    queryKey: goalKeys.list(params),
    queryFn: () => api.listGoals(params),
  });
}
