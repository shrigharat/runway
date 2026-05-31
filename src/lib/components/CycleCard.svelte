<script lang="ts">
  import type { Cycle, CycleStatus } from '@/lib/types/cycle';
  import { getCycleStatus, formatDate } from '@/lib/utils/cycle';
  import { CalendarRange } from '@lucide/svelte';
  import { STATUS_LABEL_CONFIG } from '../constants/cycle';

  let { cycle }: { cycle: Cycle } = $props();

  const status: CycleStatus = $derived(getCycleStatus(cycle));
  const s = $derived(STATUS_LABEL_CONFIG[status]);
</script>

<a href="/cycle/{cycle.id}">
  <article
    class="group bg-surface border border-border rounded-lg cursor-pointer transition-all duration-200 hover:-translate-y-px hover:border-border-hover hover:shadow-[0_0_0_1px_rgba(124,58,237,0.15),0_8px_24px_rgba(0,0,0,0.4)]"
  >
    <div class="flex flex-col gap-2.5 p-5">
      <div class="flex items-center justify-between">
        <span
          class="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest px-2 py-0.5 rounded {s.bg} {s.text}"
        >
          <s.icon size={11} />
          {s.label}
        </span>
      </div>

      <h3 class="m-0 text-[15px] font-medium text-text tracking-tight leading-snug">
        {cycle.name}
      </h3>

      {#if cycle.description}
        <p class="m-0 text-[12px] text-muted leading-relaxed line-clamp-2">{cycle.description}</p>
      {/if}

      {#if cycle.start_date && cycle.end_date}
        <p class="m-0 text-[12px] text-muted font-mono inline-flex items-center gap-1.5">
          <CalendarRange size={11} />
          {formatDate(cycle.start_date)} — {formatDate(cycle.end_date)}
        </p>
      {:else}
        <p class="m-0 text-[12px] text-faint font-mono inline-flex items-center gap-1.5">
          <CalendarRange size={11} />
          No dates set
        </p>
      {/if}
    </div>
  </article>
</a>
