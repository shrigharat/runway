import type { CycleStatus } from '@/lib/types/cycle';
import { CircleCheckIcon, ClockIcon, MilestoneIcon, RocketIcon } from '@lucide/svelte';

const STATUS_LABEL_CONFIG: Record<
  CycleStatus,
  { label: string; icon: typeof RocketIcon; text: string; bg: string }
> = {
  active: { label: 'Active', icon: RocketIcon, text: 'text-green', bg: 'bg-green-dim' },
  completed: { label: 'Completed', icon: CircleCheckIcon, text: 'text-muted', bg: 'bg-faint' },
  upcoming: { label: 'Upcoming', icon: ClockIcon, text: 'text-slate', bg: 'bg-slate-dim' },
  'no-dates': { label: 'No dates', icon: MilestoneIcon, text: 'text-muted', bg: 'bg-faint' },
};

export { STATUS_LABEL_CONFIG };
