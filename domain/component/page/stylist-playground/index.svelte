<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DOMAIN_SCREEN } from '$stylist/domain/const/object/domain-screen';
	import DomainMenu from '$stylist/domain/component/molecule/domain-menu/index.svelte';
	import DeviceViewport from '$stylist/domain/component/molecule/device-viewport/index.svelte';
	import WorkspaceHints from '$stylist/domain/component/molecule/workspace-hints/index.svelte';

	import StylistLibrary from '$stylist/domain/component/page/stylist-library/index.svelte';

	import type { RecipeStylistPlayground } from '$stylist/domain/interface/recipe/stylist-playground';

	import createStylistPlaygroundState from '$stylist/domain/component/page/stylist-playground/state.svelte';
	import { PLAYGROUND_DEFAULTS } from '$stylist/domain/const/object/playground-defaults';

	let {
		tree = {},
		initialScreen = DOMAIN_SCREEN.LANDING,
		route,
		onNavigate,
		startEntity,
		reports,
		initialDomain,
		initialCluster,
		initialJoint,
		initialPreviewMode = PLAYGROUND_DEFAULTS.previewMode,
		class: className = ''
	}: RecipeStylistPlayground = $props();

	const state = createStylistPlaygroundState(() => ({
		tree: tree,
		initialScreen: initialScreen,
		route: route,
		onNavigate: onNavigate,
		reports: reports,
		startEntity: startEntity
	}));
</script>

<svelte:window
	onkeydown={(event) => {
		if (event.target instanceof Element && event.target.closest('[role="dialog"], dialog')) return;
		if (event.key === 'Escape') state.screenState.fullscreen = false;
	}}
/>

{#snippet domainMenu(
	variant: 'full' | 'settings' | 'pages' = state.screenState.mobile ? 'settings' : 'full'
)}
	<DomainMenu
		{variant}
		landingVisible={state.screenState.currentScreen === DOMAIN_SCREEN.LANDING}
		componentsVisible={state.screenState.currentScreen === DOMAIN_SCREEN.COMPONENTS}
		domainVisible={state.screenState.currentScreen === DOMAIN_SCREEN.DOMAIN}
		howItWorksOpen={state.screenState.currentScreen === DOMAIN_SCREEN.HOW_IT_WORKS}
		settingsOpen={state.screenState.isSettingsOpen}
		reportsVisible={state.screenState.currentScreen === DOMAIN_SCREEN.REPORTS}
		onReportsToggle={reports ? state.screenState.handleReportsToggle : undefined}
		onLandingToggle={state.screenState.handleLandingToggle}
		onComponentsToggle={state.screenState.handleComponentsToggle}
		onDomainToggle={state.screenState.handleDomainToggle}
		onHowItWorksToggle={state.screenState.handleHowItWorksToggle}
		onSettingsToggle={state.screenState.handleSettingsToggle}
		onManifestReload={state.screenState.handleManifestReload}
	/>
{/snippet}

<div
	inert={state.screenState.mobile && state.screenState.isSettingsOpen}
	class="c-stylist-playground {className}"
	class:c-stylist-playground--components={state.screenState.currentScreen ===
		DOMAIN_SCREEN.COMPONENTS}
	class:c-stylist-playground--domain={state.screenState.currentScreen === DOMAIN_SCREEN.DOMAIN}
	class:fullscreen={state.screenState.fullscreen &&
		state.screenState.currentScreen === DOMAIN_SCREEN.DOMAIN}
	style:--domain-module-icon-size="{state.iconSizes.module}px"
	style:--domain-domain-icon-size="{state.iconSizes.domain}px"
	style:--domain-cluster-icon-size="{state.iconSizes.cluster}px"
	style:--domain-joint-icon-size="{state.iconSizes.joint}px"
	style:--domain-search-icon-size="{state.iconSizes.search}px"
>
	{#if state.screenState.currentScreen === DOMAIN_SCREEN.DOMAIN}
		{#await state.loadDomainExplorer() then module}
			{@const DomainExplorer = module.default}
			{#key state.screenState.explorerKey}
				<DomainExplorer
					{tree}
					initialDomain={state.selectedStory[0] || initialDomain}
					initialCluster={state.selectedStory[1] || initialCluster}
					initialJoint={state.selectedStory[2] || initialJoint}
					initialEntityPath={state.screenState.selectedStoryPath || undefined}
					initialPreviewMode={state.screenState.selectedStoryPath ? 'story' : initialPreviewMode}
					componentMode={state.componentMode}
					onSelectionChange={(selection) =>
						state.screenState.handleExplorerSelection(selection.entityPath)}
					storyWidth={state.storyWidths[state.screenState.storyDevice]}
					bind:storyDevice={state.screenState.storyDevice}
					bind:fullscreen={state.screenState.fullscreen}
					menu={domainMenu as Snippet}
					bind:deviceViewportVisible={state.deviceViewportVisible}
				/>
			{/key}
		{/await}
	{:else if state.screenState.currentScreen === DOMAIN_SCREEN.REPORTS && reports}
		{@render reports()}
	{:else if state.screenState.currentScreen === DOMAIN_SCREEN.HOW_IT_WORKS}
		{#await state.loadStylistGuide() then module}
			{@const StylistGuide = module.default}
			<StylistGuide
				onOpenLanding={state.screenState.handleLandingToggle}
				onBrowseComponents={state.screenState.handleComponentsToggle}
			/>
		{/await}
	{:else if state.screenState.currentScreen === DOMAIN_SCREEN.LANDING}
		<StylistLibrary
			rootDomainCount={Array.isArray(tree) ? tree.length : Object.keys(tree).length}
			storyModuleCount={state.storyModuleCount}
			onBrowseComponents={state.screenState.handleComponentsToggle}
			onOpenPlayground={state.screenState.handleDomainToggle}
			onOpenWorkspace={state.screenState.handleDomainToggle}
			onOpenGuide={state.screenState.handleHowItWorksToggle}
		/>
	{/if}

	{#if state.screenState.catalogVisited}
		<div
			class="components-screen"
			hidden={state.screenState.currentScreen !== DOMAIN_SCREEN.COMPONENTS}
		>
			{#await state.loadStylistComponents() then module}
				{@const StylistComponents = module.default}
				<StylistComponents {...state.catalog} onOpenStory={state.screenState.openStory}>
					{#snippet menu()}{@render domainMenu()}{/snippet}
				</StylistComponents>
			{/await}
		</div>
	{/if}

	{#if state.screenState.currentScreen !== DOMAIN_SCREEN.COMPONENTS}
		<div class="menu-shell">
			{#if !state.screenState.mobile && state.deviceViewportVisible}
				{@render displaySettings()}
			{/if}
			{@render domainMenu()}
		</div>
	{/if}
</div>

<WorkspaceHints />

{#snippet displaySettings()}
	<DeviceViewport
		value={state.screenState.storyDevice}
		width={state.storyWidths[state.screenState.storyDevice]}
		widths={state.storyWidths}
		onWidthChange={(width) => (state.storyWidths[state.screenState.storyDevice] = width)}
		fullscreen={state.screenState.fullscreen}
		onChange={(next) => (state.screenState.storyDevice = next)}
		onFullscreenChange={(next) => (state.screenState.fullscreen = next)}
	/>
{/snippet}

{#snippet pageNavigation()}{@render domainMenu('pages')}{/snippet}

{#if state.screenState.isSettingsOpen}
	{#await state.loadDomainSettings() then module}
		{@const DomainSettings = module.default}
		<DomainSettings
			open={state.screenState.isSettingsOpen}
			modal={state.screenState.mobile}
			navigation={(state.screenState.mobile ? pageNavigation : undefined) as Snippet | undefined}
			displaySettings={(state.screenState.mobile ? displaySettings : undefined) as
				Snippet | undefined}
			bind:iconSizes={state.iconSizes}
			bind:componentMode={state.componentMode}
			onClose={state.screenState.closeSettings}
		/>
	{/await}
{/if}

<style>
	.c-stylist-playground {
		position: relative;
		min-height: 100vh;
	}

	:global(html:has(.c-stylist-playground)) {
		scrollbar-gutter: stable;
	}

	:global(body:has(.c-stylist-playground)) {
		scrollbar-gutter: auto;
	}

	:global(html:has(.c-stylist-playground--domain)),
	:global(body:has(.c-stylist-playground--domain)) {
		overflow: hidden;
	}

	.c-stylist-playground--domain {
		box-sizing: border-box;
		height: 100dvh;
		min-height: 0;
		overflow: hidden;
	}

	.c-stylist-playground.fullscreen {
		padding-top: 0;
	}

	.components-screen {
		min-height: 100dvh;
		box-sizing: border-box;
		padding-top: 0;
	}

	.menu-shell {
		position: fixed;
		inset: 0.75rem 0.75rem auto auto;
		z-index: 1000;
		display: flex;
		align-items: stretch;
		justify-content: flex-end;
		gap: 0.55rem;
		width: max-content;
		max-width: calc(100vw - 1.5rem);
	}

	@media (max-width: 840px) {
		:global(html:has(.c-stylist-playground--domain)) {
			scrollbar-gutter: auto;
		}
		.c-stylist-playground {
			padding-top: calc(env(safe-area-inset-top, 0px) + 6rem);
		}

		.c-stylist-playground--components,
		.c-stylist-playground--domain {
			padding-top: 0;
		}
		.c-stylist-playground--domain .menu-shell {
			display: none;
		}
		.components-screen {
			padding-top: 0;
		}

		.menu-shell {
			inset: calc(env(safe-area-inset-top, 0px) + 0.5rem) 0.5rem auto auto;
			width: auto;
			flex-wrap: wrap;
			justify-content: flex-end;
		}
	}
</style>
