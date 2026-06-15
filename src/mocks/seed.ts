import type { Client, Goal, GoalStatus, Owner, Priority } from '../api/types';

const owners: Owner[] = [
  { id: 'o1', name: 'Avery Quinn', avatarUrl: 'https://i.pravatar.cc/80?u=o1' },
  { id: 'o2', name: 'Jordan Lee', avatarUrl: 'https://i.pravatar.cc/80?u=o2' },
  { id: 'o3', name: 'Priya Nair', avatarUrl: 'https://i.pravatar.cc/80?u=o3' },
  { id: 'o4', name: 'Marco Rossi', avatarUrl: 'https://i.pravatar.cc/80?u=o4' },
  { id: 'o5', name: 'Sam Okafor', avatarUrl: 'https://i.pravatar.cc/80?u=o5' },
  { id: 'o6', name: 'Lin Chen', avatarUrl: 'https://i.pravatar.cc/80?u=o6' },
];

const clients: Client[] = [
  { id: 'c1', name: 'Northwind Traders' },
  { id: 'c2', name: 'Contoso Ltd' },
  { id: 'c3', name: 'Fabrikam Inc' },
  { id: 'c4', name: 'Tailspin Toys' },
  { id: 'c5', name: 'Adventure Works' },
  { id: 'c6', name: 'Wide World Importers' },
  { id: 'c7', name: 'Proseware' },
  { id: 'c8', name: 'Lucerne Publishing' },
];

const statuses: GoalStatus[] = ['NotStarted', 'InProgress', 'Blocked', 'Done'];
const priorities: Priority[] = ['Low', 'Medium', 'High'];

const titles = [
  'Migrate client to managed backups',
  'Quarterly security review',
  'Roll out MFA across all endpoints',
  'Decommission legacy file server',
  'Standardize patch management',
  'Document network topology',
  'Onboard new finance team',
  'Renew SSL certificates',
  'Audit admin access',
  'Set up disaster recovery plan',
  'Upgrade firewall firmware',
  'Consolidate SaaS licenses',
  'Implement endpoint monitoring',
  'Review vendor contracts',
  'Run phishing simulation',
  'Migrate email to new tenant',
  'Establish change management process',
  'Deploy password manager',
  'Harden remote access policy',
  'Plan hardware refresh cycle',
];

// Deterministic pseudo-random so the seed is stable per session.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildGoals(count: number): Goal[] {
  const rand = mulberry32(42);
  const pick = <T>(arr: T[]) => arr[Math.floor(rand() * arr.length)];
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;

  return Array.from({ length: count }, (_, i) => {
    const createdOffset = Math.floor(rand() * 120) * day;
    const dueOffset = Math.floor(rand() * 90 - 20) * day;
    const status = pick(statuses);
    return {
      id: `g${i + 1}`,
      title: `${pick(titles)}`,
      description:
        'Coordinate with the client to scope, schedule, and verify completion of this initiative.',
      status,
      priority: pick(priorities),
      ownerId: pick(owners).id,
      clientId: pick(clients).id,
      dueDate: new Date(now + dueOffset).toISOString(),
      progress: status === 'Done' ? 100 : Math.floor(rand() * 95),
      createdAt: new Date(now - createdOffset).toISOString(),
      updatedAt: new Date(now - Math.floor(createdOffset / 2)).toISOString(),
    } satisfies Goal;
  });
}

export const seedData = {
  owners,
  clients,
  goals: buildGoals(64),
};
