export type GoalStatus = 'NotStarted' | 'InProgress' | 'Blocked' | 'Done';

export type Priority = 'Low' | 'Medium' | 'High';

export interface Goal {
  id: string;
  title: string;
  description: string;
  status: GoalStatus;
  priority: Priority;
  ownerId: string;
  clientId: string;
  dueDate: string; // ISO date
  progress: number; // 0-100
  createdAt: string;
  updatedAt: string;
}

export interface Owner {
  id: string;
  name: string;
  avatarUrl: string;
}

export interface Client {
  id: string;
  name: string;
}

export type GoalSort =
  | 'title'
  | '-title'
  | 'dueDate'
  | '-dueDate'
  | 'progress'
  | '-progress';

export interface GoalListParams {
  status?: GoalStatus;
  search?: string;
  sort?: GoalSort;
  page?: number;
  pageSize?: number;
}

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface CreateGoalInput {
  title: string;
  description: string;
  status: GoalStatus;
  priority: Priority;
  ownerId: string;
  clientId: string;
  dueDate: string;
}

export type UpdateGoalInput = Partial<Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>>;

export interface BulkStatusInput {
  ids: string[];
  status: GoalStatus;
}
