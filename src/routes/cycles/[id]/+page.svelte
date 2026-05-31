<svelte:head>
  <title>Cycles — Runway</title>
</svelte:head>

<div class="min-h-screen bg-bg text-text">
  <main class="max-w-5xl mx-auto px-6 py-10">
    <!-- Page heading -->
    <div class="flex items-start justify-between mb-8">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight text-text leading-tight mb-1">Cycles</h1>
        <!-- bind: total count from query -->
        <p class="text-[13px] text-muted">24 total</p>
      </div>
      <!-- bind: could add a "New cycle" CTA here -->
    </div>

    <!-- Filters row -->
    <div class="flex items-center gap-3 mb-6">
      <!-- Status tabs -->
      <!-- bind: selectedStatus state, onclick handler per tab -->
      <div class="flex items-center gap-1 bg-surface border border-border rounded-lg p-1">
        <!-- Active tab has bg-surface-raised text-text, inactive has text-muted -->
        <button
          class="text-[12px] font-medium px-3 py-1.5 rounded-md bg-surface-raised text-text transition-colors duration-150 cursor-pointer"
        >
          All
        </button>
        <button
          class="text-[12px] font-medium px-3 py-1.5 rounded-md text-muted hover:text-text transition-colors duration-150 cursor-pointer"
        >
          Active
        </button>
        <button
          class="text-[12px] font-medium px-3 py-1.5 rounded-md text-muted hover:text-text transition-colors duration-150 cursor-pointer"
        >
          Upcoming
        </button>
        <button
          class="text-[12px] font-medium px-3 py-1.5 rounded-md text-muted hover:text-text transition-colors duration-150 cursor-pointer"
        >
          Completed
        </button>
      </div>

      <!-- Search -->
      <!-- bind: searchQuery bind:value -->
      <div class="relative ml-auto">
        <input
          type="text"
          placeholder="Search cycles..."
          class="bg-surface border border-border rounded-lg pl-8 pr-3 py-1.5 text-[13px] text-text placeholder:text-muted focus:outline-none focus:border-border-hover w-56 transition-colors duration-150"
        />
        <!-- icon: Search size={13} absolute left-2.5 top-1/2 -translate-y-1/2 text-muted -->
        <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted text-[11px]">⌕</span>
      </div>
    </div>

    <!-- Loading state -->
    <!-- bind: {#if cyclesQuery.isLoading} -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
      <!-- bind: {#each Array.from({ length: 6 }) as _}<CycleCardSkeleton />{/each} -->

      <!-- Skeleton card (repeat 6×) -->
      <div class="bg-surface border border-border rounded-lg p-5 animate-pulse">
        <div class="h-5 w-16 bg-faint rounded mb-3"></div>
        <div class="h-4 w-3/4 bg-faint rounded mb-2"></div>
        <div class="h-3 w-full bg-faint rounded mb-1"></div>
        <div class="h-3 w-2/3 bg-faint rounded mb-4"></div>
        <div class="h-3 w-1/2 bg-faint rounded"></div>
      </div>
      <div class="bg-surface border border-border rounded-lg p-5 animate-pulse">
        <div class="h-5 w-16 bg-faint rounded mb-3"></div>
        <div class="h-4 w-3/4 bg-faint rounded mb-2"></div>
        <div class="h-3 w-full bg-faint rounded mb-1"></div>
        <div class="h-3 w-2/3 bg-faint rounded mb-4"></div>
        <div class="h-3 w-1/2 bg-faint rounded"></div>
      </div>
      <div class="bg-surface border border-border rounded-lg p-5 animate-pulse">
        <div class="h-5 w-16 bg-faint rounded mb-3"></div>
        <div class="h-4 w-3/4 bg-faint rounded mb-2"></div>
        <div class="h-3 w-full bg-faint rounded mb-1"></div>
        <div class="h-3 w-2/3 bg-faint rounded mb-4"></div>
        <div class="h-3 w-1/2 bg-faint rounded"></div>
      </div>
    </div>
    <!-- bind: {/if} -->

    <!-- Cycles grid -->
    <!-- bind: {#each cycles as cycle}<CycleCard {cycle} />{/each} -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
      <!-- Example: active cycle card -->
      <a href="/cycle/example-id-1">
        <article
          class="group bg-surface border border-border rounded-lg cursor-pointer transition-all duration-200 hover:-translate-y-px hover:border-border-hover hover:shadow-[0_0_0_1px_rgba(124,58,237,0.15),0_8px_24px_rgba(0,0,0,0.4)]"
        >
          <div class="flex flex-col gap-2.5 p-5">
            <span
              class="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest px-2 py-0.5 rounded w-fit bg-green-dim text-green"
            >
              <!-- icon: RocketIcon size={11} -->
              Active
            </span>
            <h3 class="m-0 text-[15px] font-medium text-text tracking-tight leading-snug">
              v2.4 — Backend Hardening
            </h3>
            <p class="m-0 text-[12px] text-muted leading-relaxed line-clamp-2">
              Stabilise the API layer, improve error handling, and shore up rate limiting before the
              Q3 push.
            </p>
            <p class="m-0 text-[12px] text-muted font-mono inline-flex items-center gap-1.5">
              <!-- icon: CalendarRange size={11} -->
              May 12, 2026 — Jun 6, 2026
            </p>
          </div>
        </article>
      </a>

      <!-- Example: upcoming cycle card -->
      <a href="/cycle/example-id-2">
        <article
          class="group bg-surface border border-border rounded-lg cursor-pointer transition-all duration-200 hover:-translate-y-px hover:border-border-hover hover:shadow-[0_0_0_1px_rgba(124,58,237,0.15),0_8px_24px_rgba(0,0,0,0.4)]"
        >
          <div class="flex flex-col gap-2.5 p-5">
            <span
              class="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest px-2 py-0.5 rounded w-fit bg-slate-dim text-slate"
            >
              <!-- icon: ClockIcon size={11} -->
              Upcoming
            </span>
            <h3 class="m-0 text-[15px] font-medium text-text tracking-tight leading-snug">
              v2.5 — Dashboard Overhaul
            </h3>
            <p class="m-0 text-[12px] text-muted leading-relaxed line-clamp-2">
              Redesign the main dashboard with new chart components and a faster data pipeline.
            </p>
            <p class="m-0 text-[12px] text-muted font-mono inline-flex items-center gap-1.5">
              <!-- icon: CalendarRange size={11} -->
              Jun 9, 2026 — Jul 4, 2026
            </p>
          </div>
        </article>
      </a>

      <!-- Example: completed cycle card -->
      <a href="/cycle/example-id-3">
        <article
          class="group bg-surface border border-border rounded-lg cursor-pointer transition-all duration-200 hover:-translate-y-px hover:border-border-hover hover:shadow-[0_0_0_1px_rgba(124,58,237,0.15),0_8px_24px_rgba(0,0,0,0.4)]"
        >
          <div class="flex flex-col gap-2.5 p-5">
            <span
              class="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest px-2 py-0.5 rounded w-fit bg-faint text-muted"
            >
              <!-- icon: CircleCheckIcon size={11} -->
              Completed
            </span>
            <h3 class="m-0 text-[15px] font-medium text-text tracking-tight leading-snug">
              v2.3 — Auth Refresh
            </h3>
            <p class="m-0 text-[12px] text-muted leading-relaxed line-clamp-2">
              Migrated to the new OAuth 2.0 flow and retired the legacy session middleware.
            </p>
            <p class="m-0 text-[12px] text-muted font-mono inline-flex items-center gap-1.5">
              <!-- icon: CalendarRange size={11} -->
              Apr 1, 2026 — Apr 25, 2026
            </p>
          </div>
        </article>
      </a>

      <!-- Example: no-dates cycle card -->
      <a href="/cycle/example-id-4">
        <article
          class="group bg-surface border border-border rounded-lg cursor-pointer transition-all duration-200 hover:-translate-y-px hover:border-border-hover hover:shadow-[0_0_0_1px_rgba(124,58,237,0.15),0_8px_24px_rgba(0,0,0,0.4)]"
        >
          <div class="flex flex-col gap-2.5 p-5">
            <span
              class="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest px-2 py-0.5 rounded w-fit bg-faint text-muted"
            >
              <!-- icon: MilestoneIcon size={11} -->
              No dates
            </span>
            <h3 class="m-0 text-[15px] font-medium text-text tracking-tight leading-snug">
              Backlog — Unscheduled
            </h3>
            <p class="m-0 text-[12px] text-faint font-mono inline-flex items-center gap-1.5">
              <!-- icon: CalendarRange size={11} -->
              No dates set
            </p>
          </div>
        </article>
      </a>
    </div>

    <!-- Empty state -->
    <!-- bind: {#if cycles.length === 0 && !cyclesQuery.isLoading} -->
    <div class="flex flex-col items-center justify-center py-20 text-center hidden">
      <!-- icon: Layers size={32} class="text-faint mb-4" -->
      <p class="text-[15px] font-medium text-text mb-1">No cycles found</p>
      <p class="text-[13px] text-muted">
        Try adjusting your filters or create a new cycle in Plane.
      </p>
    </div>
    <!-- bind: {/if} -->

    <!-- Load more -->
    <!-- bind: {#if cyclesQuery.hasNextPage} -->
    <div class="flex justify-center mt-4">
      <!-- bind: onclick={() => cyclesQuery.fetchNextPage()} disabled={cyclesQuery.isFetchingNextPage} -->
      <button
        class="bg-purple text-white px-4 py-2 rounded-md hover:bg-purple-dark transition-colors duration-150 cursor-pointer text-[13px] font-medium"
      >
        Load more
      </button>
    </div>
    <!-- bind: {/if} -->
  </main>
</div>
