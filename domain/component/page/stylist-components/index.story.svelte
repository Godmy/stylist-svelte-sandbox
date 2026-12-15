<script lang="ts">
	// Render of index.story.ts: the catalog needs Set selections and its required callbacks.
	import StylistComponents from '$stylist/domain/component/page/stylist-components/index.svelte';
	import type { RecipeStylistComponents } from '$stylist/domain/interface/recipe/stylist-components';

	let args: Partial<RecipeStylistComponents> = $props();
	const noop = () => {};
</script>

<StylistComponents
	{...args}
	stories={args.stories ?? []}
	categories={args.categories ?? []}
	categoryCounts={args.categoryCounts ?? {}}
	tags={args.tags ?? []}
	searchQuery={args.searchQuery ?? ''}
	selectedCategories={new Set()}
	selectedTags={new Set()}
	viewMode={args.viewMode ?? 'grid'}
	sortBy={args.sortBy ?? 'name'}
	showFilters={args.showFilters ?? true}
	stats={args.stats ?? { total: 0, filtered: 0 }}
	onSearchQueryChange={noop}
	onToggleCategory={noop}
	onToggleTag={noop}
	onViewModeChange={noop}
	onSortByChange={noop}
	onToggleFilters={noop}
	onClearFilters={noop}
	onOpenStory={noop}
/>
