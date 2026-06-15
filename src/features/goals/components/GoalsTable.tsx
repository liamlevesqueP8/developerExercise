import { Skeleton, Table, Text } from '@mantine/core';
import { useGoalsQuery } from '../queries/goal-queries';
import { GoalStatusBadge } from './GoalStatusBadge';

/**
 * EXAMPLE starting point — shows the data-fetching + design-system pattern.
 *
 * It fetches the first page of goals and renders a few columns with a loading
 * skeleton. Extend this (columns, filtering, sorting, row click, selection,
 * mutations, ...) per the task, or restructure however you prefer.
 */
export function GoalsTable() {
  const { data, isLoading, isError, error } = useGoalsQuery({ page: 1, pageSize: 25 });

  if (isError) {
    return <Text c="red">Failed to load goals: {(error as Error).message}</Text>;
  }

  if (isLoading) {
    return (
      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Title</Table.Th>
            <Table.Th>Status</Table.Th>
            <Table.Th>Progress</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {Array.from({ length: 6 }).map((_, i) => (
            <Table.Tr key={i}>
              <Table.Td>
                <Skeleton height={16} width="60%" />
              </Table.Td>
              <Table.Td>
                <Skeleton height={16} width={80} />
              </Table.Td>
              <Table.Td>
                <Skeleton height={16} width={40} />
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    );
  }

  return (
    <Table highlightOnHover>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Title</Table.Th>
          <Table.Th>Status</Table.Th>
          <Table.Th>Progress</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {data?.data.map((goal) => (
          <Table.Tr key={goal.id}>
            <Table.Td>{goal.title}</Table.Td>
            <Table.Td>
              <GoalStatusBadge status={goal.status} />
            </Table.Td>
            <Table.Td>{goal.progress}%</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
