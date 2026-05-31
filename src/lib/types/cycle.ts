export interface Cycle {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  start_date: string | null;
  end_date: string | null;
  view_props: Record<string, unknown>;
  sort_order: number;
  created_by: string;
  updated_by: string;
  project: string;
  workspace: string;
  owned_by: string;
}

export type CycleStatus = "active" | "completed" | "upcoming" | "no-dates";
