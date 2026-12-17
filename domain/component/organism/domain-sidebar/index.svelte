<script lang="ts">
	import DomainToolbar from '$stylist/domain/component/molecule/domain-toolbar/index.svelte';
	import ClusterToolbar from '$stylist/domain/component/molecule/cluster-toolbar/index.svelte';
	import JointToolbar from '$stylist/domain/component/molecule/joint-toolbar/index.svelte';
	import DomainList from '$stylist/domain/component/molecule/domain-list/index.svelte';
	import type { RecipeDomainSidebar } from '$stylist/domain/interface/recipe/domain-sidebar';

	import createDomainSidebarComponentState from '$stylist/domain/component/organism/domain-sidebar/state.svelte';

	let {
		activeDomain,
		activeCluster,
		activeJoint,
		availableDomains = [],
		availableClusters,
		availableJoints,
		entities = [],
		listLabel,
		componentMode = false,
		entityGroups,
		activeEntityPath,
		draggableEntities = false,
		onModuleSelect,
		onDomainSelect,
		onClusterSelect,
		onJointSelect,
		onEntitySelect,
		onEntityAdd,
		onEntityDragStart,
		class: className = ''
	}: RecipeDomainSidebar = $props();

	const state = createDomainSidebarComponentState(() => ({
		activeDomain: activeDomain,
		availableDomains: availableDomains
	}));
</script>

<aside class="c-domain-sidebar {className}" aria-label="Taxonomy">
	<div class="sidebar-grid" class:component-mode={componentMode && !!entityGroups}>
		<nav class="module-toolbar" aria-label="Modules">
			{#each state.modules as module (module.name)}
				<button
					type="button"
					title={module.name}
					aria-label={module.name}
					aria-current={state.activeModule === module.name ? 'page' : undefined}
					class:active={state.activeModule === module.name}
					onclick={() => {
						if (state.activeModule === module.name) return;
						if (onModuleSelect) onModuleSelect(module.name, module.domains);
						else onDomainSelect?.(module.domains[0]);
					}}
				>
					{@html state.moduleIcons[`../../../data/icon/module/${module.name}.svg`] ??
						state.moduleIcons['../../../data/icon/module/default.svg'] ??
						''}
				</button>
			{/each}
		</nav>
		<DomainToolbar
			active={activeDomain}
			domains={state.visibleDomains}
			orientation="vertical"
			showLabel={false}
			onSelect={onDomainSelect}
		/>

		{#if !(componentMode && entityGroups)}
			<ClusterToolbar
				active={activeCluster}
				{availableClusters}
				showLabel={false}
				onSelect={onClusterSelect}
			/>

			<JointToolbar
				active={activeJoint}
				{availableJoints}
				showLabel={false}
				onSelect={onJointSelect}
			/>
		{/if}

		<DomainList
			{entities}
			label={listLabel}
			groups={componentMode ? entityGroups : undefined}
			activePath={activeEntityPath}
			draggable={draggableEntities}
			onSelect={onEntitySelect}
			onAdd={onEntityAdd}
			onDragStart={onEntityDragStart}
		/>
	</div>
</aside>

<style>
	.c-domain-sidebar {
		display: grid;
		grid-template-rows: minmax(0, 1fr);
		border-right: 1px solid var(--color-border-primary);
		background: var(--color-background-primary);
	}

	.sidebar-grid {
		display: grid;
		grid-template-columns:
			calc(var(--domain-module-icon-size, 16px) + 16px)
			calc(var(--domain-domain-icon-size, 16px) + 16px) minmax(216px, max-content);
		grid-template-rows: auto auto minmax(0, 1fr);
		min-height: 0;
		align-content: start;
	}

	.sidebar-grid :global(.c-domain-toolbar) {
		--taxonomy-icon-size: var(--domain-domain-icon-size, 16px);
		grid-column: 2;
		grid-row: 1 / span 3;
		box-sizing: border-box;
		width: calc(var(--taxonomy-icon-size) + 16px);
		height: auto;
		align-self: stretch;
		border-right: 1px solid var(--color-border-primary);
	}

	.sidebar-grid :global(.c-cluster-toolbar) {
		--taxonomy-icon-size: var(--domain-cluster-icon-size, 16px);
		grid-column: 3;
		grid-row: 1;
		min-width: 0;
	}

	.sidebar-grid :global(.c-joint-toolbar) {
		--taxonomy-icon-size: var(--domain-joint-icon-size, 16px);
		grid-column: 3;
		grid-row: 2;
		min-width: 0;
	}

	.sidebar-grid :global(.c-domain-list) {
		grid-column: 3;
		grid-row: 3;
		min-height: 0;
		min-width: 0;
		contain: inline-size;
	}
	/* Component mode: without cluster and joint rows the list takes the whole column. */
	.sidebar-grid.component-mode :global(.c-domain-list) {
		grid-row: 1 / span 3;
	}
	.sidebar-grid :global(.c-icon-toolbar .toolbar-btn) {
		width: calc(var(--taxonomy-icon-size, 16px) + 12px);
		height: calc(var(--taxonomy-icon-size, 16px) + 12px);
		flex-shrink: 0;
	}
	.sidebar-grid :global(.c-icon-toolbar .icon),
	.sidebar-grid :global(.c-icon-toolbar .icon svg) {
		width: var(--taxonomy-icon-size, 16px);
		height: var(--taxonomy-icon-size, 16px);
	}
	.module-toolbar {
		grid-column: 1;
		grid-row: 1 / span 3;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1px;
		padding: 2px;
		min-height: 0;
		overflow-y: auto;
		overflow-x: hidden;
		border-right: 1px solid var(--color-border-primary);
	}
	.module-toolbar button {
		display: grid;
		place-items: center;
		width: calc(var(--domain-module-icon-size, 16px) + 12px);
		height: calc(var(--domain-module-icon-size, 16px) + 12px);
		flex-shrink: 0;
		padding: 0;
		border: 0;
		border-radius: 4px;
		background: transparent;
		color: var(--color-text-secondary);
		cursor: pointer;
	}
	.module-toolbar button:hover {
		background: var(--color-background-secondary);
		color: var(--color-text-primary);
	}
	.module-toolbar button.active {
		background: color-mix(in srgb, var(--color-primary-500) 15%, transparent);
		color: var(--color-primary-600);
	}
	/* Selection bars mirror each other across the module/domain divider:
	   the module bar sits on its right edge, the domain bar on its left edge. */
	.module-toolbar button {
		position: relative;
	}
	.module-toolbar button.active::after,
	.sidebar-grid :global(.c-domain-toolbar.vertical .active-indicator) {
		position: absolute;
		top: 5px;
		bottom: 5px;
		width: 3px;
		height: auto;
		background: var(--color-primary-500);
	}
	.module-toolbar button.active::after {
		content: '';
		right: 0;
		border-radius: 3px 0 0 3px;
	}
	.sidebar-grid :global(.c-domain-toolbar.vertical .active-indicator) {
		left: 0;
		right: auto;
		border-radius: 0 3px 3px 0;
	}
	/* Horizontal rows (cluster, joint) carry the same bar at the bottom of the selected button. */
	.sidebar-grid :global(.c-cluster-toolbar .active-indicator),
	.sidebar-grid :global(.c-joint-toolbar .active-indicator) {
		top: auto;
		bottom: 0;
		left: 5px;
		right: 5px;
		width: auto;
		height: 3px;
		border-radius: 3px 3px 0 0;
		background: var(--color-primary-500);
	}
	.module-toolbar button:focus-visible {
		outline: 2px solid var(--color-primary-500);
		outline-offset: -2px;
	}
	.module-toolbar :global(svg) {
		color: var(--color-icon-primary, currentColor);
		width: var(--domain-module-icon-size, 16px);
		height: var(--domain-module-icon-size, 16px);
	}

	@media (max-width: 840px) {
		.sidebar-grid {
			grid-template-columns:
				calc(var(--domain-module-icon-size, 16px) + 16px)
				calc(var(--domain-domain-icon-size, 16px) + 16px) minmax(0, 1fr);
		}

		.sidebar-grid :global(.c-cluster-toolbar),
		.sidebar-grid :global(.c-joint-toolbar) {
			flex-wrap: wrap;
		}
	}
</style>
