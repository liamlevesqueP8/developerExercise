import { AppShell, Container, Group, Text, Title } from '@mantine/core';
import { GoalsTable } from './features/goals/components/GoalsTable';

export default function App() {
  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Text fw={700}>Goals Workspace</Text>
          <Text size="sm" c="dimmed">
            Senior Frontend — pair build
          </Text>
        </Group>
      </AppShell.Header>

      <AppShell.Main>
        <Container size="xl">
          <Title order={2} mb="md">
            Goals
          </Title>
          <GoalsTable />
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
