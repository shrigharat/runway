<!-- src/routes/+layout.svelte -->
<script>
  import { QueryClientProvider } from '@tanstack/svelte-query';
  import { queryClient } from '@/lib/tanstack-query/client';
  import { SvelteQueryDevtools } from '@tanstack/svelte-query-devtools';
  import { PlaneTakeoff, Settings } from '@lucide/svelte';
</script>

<QueryClientProvider client={queryClient}>
  <header class="border-b border-border">
    <div class="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        <div class="w-6 h-6 rounded bg-purple flex items-center justify-center text-white">
          <PlaneTakeoff size={13} />
        </div>
        <span class="text-[15px] font-semibold tracking-tight text-text">Runway</span>
        <span class="text-[11px] font-mono text-muted border border-border px-1.5 py-0.5 rounded"
          >Plane-powered</span
        >
      </div>
      <button
        class="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-text transition-colors duration-150 cursor-pointer"
      >
        <Settings size={13} />
        Settings
      </button>
    </div>
  </header>
  <slot />

  {#if import.meta.env.DEV}
    <SvelteQueryDevtools />
  {/if}
</QueryClientProvider>
