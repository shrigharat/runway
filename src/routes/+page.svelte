<script lang="ts">
  import CycleCard from '$lib/components/CycleCard.svelte';
  import CycleCardSkeleton from '$lib/components/CycleCardSkeleton.svelte';
  import { CycleService } from '@/lib/service/cycle';
  import type { PaginationCursor, PaginationResponse } from '@/lib/types/api';
  import type { Cycle } from '@/lib/types/cycle';
  import { getCycleStatus } from '@/lib/utils/cycle';
  import { PlaneTakeoff, Settings, Layers } from '@lucide/svelte';
  import { createInfiniteQuery } from '@tanstack/svelte-query';

  const perPage = 6;
  const cursor: PaginationCursor = `${perPage}:0:0`;

  const cyclesQuery = createInfiniteQuery<PaginationResponse<Cycle>>(() => {
    return {
      queryKey: ['cycles', cursor, perPage],
      queryFn: ({ pageParam }) => CycleService.getCycles(pageParam as PaginationCursor, perPage),
      getNextPageParam: (lastPage) => {
        if (lastPage.next_page_results) {
          return lastPage.next_cursor;
        }

        return undefined;
      },
      initialPageParam: cursor,
    };
  });

  const cycles = $derived(cyclesQuery.data?.pages.flatMap((page) => page.results) ?? []);
</script>

<svelte:head>
  <title>Runway — Release Tracker</title>
</svelte:head>

<div class="min-h-screen bg-bg text-text">
  <main class="max-w-5xl mx-auto px-6 py-14">
    <!-- Hero -->
    <div class="mb-12">
      <h1 class="text-4xl font-semibold tracking-tight text-text leading-tight mb-3 max-w-xl">
        Track every release.<br />Ship with confidence.
      </h1>
      <p class="text-[15px] text-muted max-w-lg leading-relaxed">
        A focused view into your Plane workspace — cycles, progress, and release health at a glance.
        No noise, just signal.
      </p>
    </div>

    <!-- Cycles section -->
    <div>
      <div class="flex items-center justify-between mb-5">
        <h2
          class="inline-flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-widest text-muted"
        >
          <Layers size={13} />
          Cycles
        </h2>
        <span class="text-[12px] font-mono text-muted">{cycles.length} total</span>
      </div>

      {#if cyclesQuery.isLoading}
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {#each Array.from({ length: perPage }) as _}
            <CycleCardSkeleton />
          {/each}
        </div>
      {/if}

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {#each cycles as cycle}
          <CycleCard {cycle} />
        {/each}
      </div>

      <div class="flex justify-center w-full mt-4">
        <button
          class="bg-purple text-white px-4 py-2 rounded-md hover:bg-purple-dark transition-colors duration-150 cursor-pointer"
          onclick={() => cyclesQuery.fetchNextPage()}>Load more</button
        >
      </div>
    </div>
  </main>
</div>
