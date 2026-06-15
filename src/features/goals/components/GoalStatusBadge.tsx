import { Badge } from '@mantine/core';
import type { GoalStatus } from '../../../api/types';

const STATUS_CONFIG: Record<GoalStatus, { label: string; color: string }> = {
  NotStarted: { label: 'Not started', color: 'gray' },
  InProgress: { label: 'In progress', color: 'blue' },
  Blocked: { label: 'Blocked', color: 'red' },
  Done: { label: 'Done', color: 'teal' },
};

export function GoalStatusBadge({ status }: { status: GoalStatus }) {
  const { label, color } = STATUS_CONFIG[status];
  return (
    <Badge color={color} variant="light">
      {label}
    </Badge>
  );
}
