<script lang="ts">
	import DomainEntity from '$stylist/domain/component/atom/domain-entity/index.svelte';
	import DomainListHeader from '$stylist/domain/component/atom/domain-list-header/index.svelte';
	import type { RecipeDomainList } from '$stylist/domain/interface/recipe/domain-list';

	let {
		entities = [],
		label,
		groups,
		activePath,
		draggable = false,
		onSelect,
		onAdd,
		onDragStart,
		class: className = ''
	}: RecipeDomainList = $props();
</script>

{#snippet entityRows(items: typeof entities)}
	{#each items as entity (entity.path)}
		<DomainEntity
			name={entity.name}
			path={entity.path}
			fileCount={entity.files.length}
			active={activePath === entity.path}
			{draggable}
			{onSelect}
			{onAdd}
			onDragStart={(event) => onDragStart?.(entity, event)}
		/>
	{/each}
{/snippet}

<div class="c-domain-list {className}" class:grouped={!!groups}>
	{#if groups}
		<div class="list-body">
			{#if groups.length === 0}
				<p class="empty-state">No entities in selected folder.</p>
			{:else}
				{#each groups as group (group.label)}
					<section class="list-group" aria-label={group.label}>
						<DomainListHeader label={group.label} count={group.entities.length} />
						<div class="group-body">{@render entityRows(group.entities)}</div>
					</section>
				{/each}
			{/if}
		</div>
	{:else}
		<DomainListHeader {label} count={entities.length} />
		<div class="list-body">
			{#if entities.length === 0}
				<p class="empty-state">No entities in selected folder.</p>
			{:else}
				{@render entityRows(entities)}
			{/if}
		</div>
	{/if}
</div>

<style>
	.c-domain-list {
		display: grid;
		grid-template-rows: auto 1fr;
		min-height: 0;
		/* No top border: the joint toolbar above already draws the 1px divider. */
		background: var(--color-background-primary);
	}

	.c-domain-list.grouped {
		grid-template-rows: minmax(0, 1fr);
	}

	.list-body {
		display: grid;
		align-content: start;
		gap: 2px;
		overflow: auto;
		padding: 0.35rem 0.35rem 0.35rem 0.1rem;
	}

	.grouped .list-body {
		padding: 0;
		gap: 0;
	}

	.list-group :global(.c-domain-list-header) {
		position: sticky;
		top: 0;
		z-index: 1;
		background: var(--color-background-primary);
	}

	.group-body {
		display: grid;
		gap: 2px;
		padding: 0.35rem 0.35rem 0.35rem 0.1rem;
	}

	.empty-state {
		margin: 0;
		padding: 1rem;
		color: var(--color-text-secondary);
		font-size: 13px;
	}
</style>
