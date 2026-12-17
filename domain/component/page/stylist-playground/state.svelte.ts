import { onMount } from 'svelte';
import { DOMAIN_SCREEN } from '$stylist/domain/const/object/domain-screen';

import createStylistPreviewCatalogState from '$stylist/domain/function/state/stylist-preview-catalog/state.svelte';

import type { DeviceFrameViewport } from '$stylist/domain/type/alias/device-frame-viewport';
import type { RecipeStylistPlayground } from '$stylist/domain/interface/recipe/stylist-playground';
import type { RecipeDomainSettings } from '$stylist/domain/interface/recipe/domain-settings';
import { countDomainStories } from '$stylist/domain/function/count/stories';
import { MediaQuery } from 'svelte/reactivity';
import type { TypeDomainScreen } from '$stylist/domain/type/alias/domain-screen';
import { PLAYGROUND_DEFAULTS } from '$stylist/domain/const/object/playground-defaults';
import { expandComponentTree } from '$stylist/domain/function/transform/expand-component-tree';
import { resolvePlaygroundEntity } from '$stylist/domain/function/resolve/playground-entity';
/** Reactive behavior of stylist-playground; props are read lazily when needed. */
export function createStylistPlaygroundState(
	getProps: () => Pick<
		RecipeStylistPlayground,
		'tree' | 'initialScreen' | 'route' | 'onNavigate' | 'reports' | 'startEntity'
	> & {
		tree: Exclude<RecipeStylistPlayground['tree'], undefined>;
		initialScreen: Exclude<RecipeStylistPlayground['initialScreen'], undefined>;
	}
) {
	function createStylistPlaygroundState(getProps: () => RecipeStylistPlayground) {
		const props = $derived(getProps());
		const expandedTree = $derived(expandComponentTree(props.tree ?? {}));
		const mobile = new MediaQuery('(max-width: 840px)');
		let currentScreen = $state<TypeDomainScreen>(getProps().initialScreen ?? DOMAIN_SCREEN.LANDING);
		let storyDevice = $state<DeviceFrameViewport>('desktop');
		let fullscreen = $state(false);
		onMount(() => {
			const mobile = window.matchMedia('(max-width: 840px)').matches;
			storyDevice = mobile ? 'mobile' : 'desktop';
			fullscreen = mobile;
		});
		let isSettingsOpen = $state(false);
		let selectedStoryPath = $state('');
		let catalogVisited = $state(getProps().initialScreen === DOMAIN_SCREEN.COMPONENTS);
		let settingsReturnRoute = '/';
		// The explorer is rebuilt only when the address comes from outside it (link, history, search).
		let explorerKey = $state(0);
		let explorerPath = '';
		let lastPlaygroundPath = '';
		let appliedRoute = '';
		// Canonical address to put in place of the current one once the host router is ready.
		let pendingReplace = $state('');
		const base = PLAYGROUND_DEFAULTS.route;

		function toRoute(entityPath: string) {
			return entityPath ? `${base}/${entityPath}` : base;
		}

		function applyRoute(route: string) {
			if (route === appliedRoute) return;
			appliedRoute = route;
			const url = new URL(route, 'https://stylist.invalid');
			const path = url.pathname.replace(/\/$/, '') || '/';
			isSettingsOpen = path === '/settings';
			if (isSettingsOpen) return;
			settingsReturnRoute = route;
			const playground = path === base || path.startsWith(`${base}/`);
			currentScreen =
				path === '/components'
					? DOMAIN_SCREEN.COMPONENTS
					: playground
						? DOMAIN_SCREEN.DOMAIN
						: path === '/about'
							? DOMAIN_SCREEN.HOW_IT_WORKS
							: path === '/reports' && props.reports
								? DOMAIN_SCREEN.REPORTS
								: DOMAIN_SCREEN.LANDING;
			if (currentScreen === DOMAIN_SCREEN.COMPONENTS) catalogVisited = true;
			if (!playground) {
				selectedStoryPath = '';
				return;
			}
			// `/playground/<domain>/<cluster>/<joint>/<family>`; `?component=` is the former form.
			const requested =
				decodeURIComponent(path.slice(base.length).replace(/^\/+/, '')) ||
				url.searchParams.get('component') ||
				props.startEntity ||
				PLAYGROUND_DEFAULTS.startEntity;
			const canonical =
				resolvePlaygroundEntity(expandedTree, { address: requested }) ??
				resolvePlaygroundEntity(expandedTree, { address: PLAYGROUND_DEFAULTS.startEntity }) ??
				requested;
			if (canonical !== explorerPath) explorerKey += 1;
			selectedStoryPath = canonical;
			lastPlaygroundPath = canonical;
			// Bare, former or misspelled addresses are replaced by the canonical one in place.
			pendingReplace = path !== toRoute(canonical) || url.search ? toRoute(canonical) : '';
		}

		if (getProps().route) applyRoute(getProps().route!);
		$effect(() => {
			if (props.route) applyRoute(props.route);
		});
		$effect(() => {
			if (!pendingReplace) return;
			const route = pendingReplace;
			pendingReplace = '';
			navigate(route, true);
		});

		function navigate(route: string, replace = false) {
			if (props.onNavigate) {
				if (route !== props.route) props.onNavigate(route, { replace });
			} else {
				applyRoute(route);
				if (typeof window !== 'undefined' && !replace) window.scrollTo({ top: 0 });
			}
		}

		/** The explorer reports every selection; the address follows it as a new history entry. */
		function handleExplorerSelection(entityPath: string) {
			if (!entityPath || currentScreen !== DOMAIN_SCREEN.DOMAIN || isSettingsOpen) return;
			explorerPath = entityPath;
			lastPlaygroundPath = entityPath;
			if (entityPath !== selectedStoryPath) {
				selectedStoryPath = entityPath;
				navigate(toRoute(entityPath));
			}
		}

		function handleComponentsToggle() {
			navigate('/components');
		}
		function openStory(path: string) {
			navigate(toRoute(path));
		}
		function handleDomainToggle() {
			navigate(toRoute(lastPlaygroundPath));
		}
		function handleLandingToggle() {
			navigate('/');
		}
		function handleHowItWorksToggle() {
			navigate('/about');
		}
		function handleReportsToggle() {
			navigate('/reports');
		}
		function handleSettingsToggle() {
			if (isSettingsOpen) closeSettings();
			else navigate('/settings');
		}
		function closeSettings() {
			navigate(settingsReturnRoute);
		}

		function handleManifestReload() {
			if (typeof window !== 'undefined') {
				window.location.reload();
			}
		}

		return {
			get mobile() {
				return mobile.current;
			},
			get storyDevice(): typeof storyDevice {
				return storyDevice;
			},
			set storyDevice(value: DeviceFrameViewport) {
				storyDevice = value;
			},
			get fullscreen(): typeof fullscreen {
				return fullscreen;
			},
			set fullscreen(value: boolean) {
				fullscreen = value;
			},
			get catalogVisited(): typeof catalogVisited {
				return catalogVisited;
			},
			get currentScreen(): typeof currentScreen {
				return currentScreen;
			},
			get isSettingsOpen(): typeof isSettingsOpen {
				return isSettingsOpen;
			},
			get selectedStoryPath(): typeof selectedStoryPath {
				return selectedStoryPath;
			},
			get explorerKey(): typeof explorerKey {
				return explorerKey;
			},
			handleExplorerSelection,
			handleComponentsToggle,
			openStory,
			handleDomainToggle,
			handleLandingToggle,
			handleHowItWorksToggle,
			handleReportsToggle,
			handleSettingsToggle,
			closeSettings,
			handleManifestReload
		};
	}
	const props = $derived(getProps());
	const screenState = createStylistPlaygroundState(() => ({
		tree: props['tree'],
		initialScreen: props['initialScreen'],
		route: props['route'],
		onNavigate: props['onNavigate'],
		reports: props['reports'],
		startEntity: props['startEntity']
	}));
	const catalog = createStylistPreviewCatalogState(() => props['tree']);
	const selectedStory = $derived(screenState.selectedStoryPath.split('/'));
	let iconSizes = $state<NonNullable<RecipeDomainSettings['iconSizes']>>({
		...PLAYGROUND_DEFAULTS.iconSizes
	});
	let componentMode = $state<boolean>(PLAYGROUND_DEFAULTS.componentMode);
	let settingsLoaded = $state(false);
	const storage = PLAYGROUND_DEFAULTS.storage;
	onMount(() => {
		if (window.matchMedia('(max-width: 840px)').matches) storyWidths.mobile = window.innerWidth;
		try {
			const saved = JSON.parse(localStorage.getItem(storage.iconSizes) ?? 'null');
			for (const key of ['module', 'domain', 'cluster', 'joint', 'search'] as const) {
				const size = saved?.[key];
				if (typeof size === 'number' && Number.isInteger(size) && size >= 12 && size <= 32) {
					iconSizes[key] = size;
				}
			}
			const mode = localStorage.getItem(storage.componentMode);
			if (mode === 'true' || mode === 'false') componentMode = mode === 'true';
		} catch {
			// Storage can be unavailable or contain an outdated value.
		}
		settingsLoaded = true;
	});
	$effect(() => {
		if (!settingsLoaded) return;
		const savedSizes = JSON.stringify(iconSizes);
		const savedMode = String(componentMode);
		try {
			localStorage.setItem(storage.iconSizes, savedSizes);
			localStorage.setItem(storage.componentMode, savedMode);
		} catch {
			// Settings still work when browser storage is unavailable.
		}
	});
	let storyWidths = $state<Record<DeviceFrameViewport, number | null>>({
		...PLAYGROUND_DEFAULTS.storyWidths
	});
	let deviceViewportVisible = $state(false);
	const storyModuleCount = $derived(countDomainStories(props['tree']));
	const loadStylistComponents = () =>
		import('$stylist/domain/component/page/stylist-components/index.svelte');
	const loadDomainExplorer = () =>
		import('$stylist/domain/component/organism/domain-explorer/index.svelte');
	const loadStylistGuide = () =>
		import('$stylist/domain/component/page/stylist-guide/index.svelte');
	const loadDomainSettings = () =>
		import('$stylist/domain/component/organism/domain-settings/index.svelte');
	return {
		get screenState(): typeof screenState {
			return screenState;
		},
		get catalog(): typeof catalog {
			return catalog;
		},
		get selectedStory(): typeof selectedStory {
			return selectedStory;
		},
		get iconSizes(): typeof iconSizes {
			return iconSizes;
		},
		set iconSizes(__nextValue: typeof iconSizes) {
			iconSizes = __nextValue;
		},
		get componentMode(): typeof componentMode {
			return componentMode;
		},
		set componentMode(__nextValue: typeof componentMode) {
			componentMode = __nextValue;
		},
		get storyWidths(): typeof storyWidths {
			return storyWidths;
		},
		set storyWidths(__nextValue: typeof storyWidths) {
			storyWidths = __nextValue;
		},
		get deviceViewportVisible(): typeof deviceViewportVisible {
			return deviceViewportVisible;
		},
		set deviceViewportVisible(__nextValue: typeof deviceViewportVisible) {
			deviceViewportVisible = __nextValue;
		},
		get storyModuleCount(): typeof storyModuleCount {
			return storyModuleCount;
		},
		get loadStylistComponents(): typeof loadStylistComponents {
			return loadStylistComponents;
		},
		get loadDomainExplorer(): typeof loadDomainExplorer {
			return loadDomainExplorer;
		},
		get loadStylistGuide(): typeof loadStylistGuide {
			return loadStylistGuide;
		},
		get loadDomainSettings(): typeof loadDomainSettings {
			return loadDomainSettings;
		}
	};
}
export default createStylistPlaygroundState;
