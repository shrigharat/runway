import type { Cycle, CycleStatus } from '@/lib/types/cycle';

export function getCycleStatus(cycle: Cycle): CycleStatus {
  if (!cycle.start_date || !cycle.end_date) return 'no-dates';
  const now = new Date();
  const start = new Date(cycle.start_date);
  const end = new Date(cycle.end_date);
  if (now < start) return 'upcoming';
  if (now > end) return 'completed';
  return 'active';
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
