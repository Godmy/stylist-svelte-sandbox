import { resolveComponentDescriptor } from '$stylist/domain/function/resolve/component-descriptor';
import { untrack } from 'svelte';

import { resolveModuleGroup } from '$stylist/domain/function/resolve/module-group';
import type { RecipeDomainExplorer } from '$stylist/domain/interface/recipe/domain-explorer';
import { MediaQuery } from 'svelte/reactivity';
import type { TreeNode } from '$stylist/tree/type/object/tree-node';
import { expandComponentTree } from '$stylist/domain/function/transform/expand-component-tree';
import { resolvePlaygroundEntity } from '$stylist/domain/function/resolve/playground-entity';
import { PLAYGROUND_DEFAULTS } from '$stylist/domain/const/object/playground-defaults';
/** Reactive behavior of domain-explorer; props are read lazily when needed. */
export function createDomainPageState(
	getProps: () => Pick<
		RecipeDomainExplorer,
		| 'tree'
		| 'initialDomain'
		| 'initialCluster'
		| 'initialJoint'
		| 'initialEntityPath'
		| 'initialPreviewMode'
		| 'onSelectionChange'
		| 'deviceViewportVisible'
		| 'componentMode'
	> & { deviceViewportVisible: Exclude<RecipeDomainExplorer['deviceViewportVisible'], undefined> }
) {
	type PreviewMode = 'file' | 'markdown' | 'story' | 'json-tree' | 'di';
	interface DomainPageInput extends Pick<
		RecipeDomainExplorer,
		| 'tree'
		| 'initialDomain'
		| 'initialCluster'
		| 'initialJoint'
		| 'initialPreviewMode'
		| 'initialEntityPath'
	> {
		storyModules: Record<string, () => Promise<StoryModule>>;
		/** Last entity per scope (`domain`, `domain/cluster`, `domain/cluster/joint`, `module:<name>`). */
		remembered: Record<string, string>;
	}
	interface SearchDomainEntry {
		id: string;
		domain: string;
		cluster: string;
		joint: string;
		family: string;
		entityPath: string;
		filePath: string;
		searchText: string;
	}
	interface DomainDependency {
		key: string;
		depth: number;
	}
	interface DomainDependencyFile {
		name: string;
		content: string;
	}
	type StoryModule = { default: unknown };

	function createDomainPageState(input: DomainPageInput) {
		const mobile = new MediaQuery('(max-width: 840px)');
		let drawerOpen = $state(false);
		const { storyModules, initialDomain, initialCluster, initialJoint, initialPreviewMode } = input;
		const tree = expandComponentTree(input.tree);

		let activeDomain = $state(
			tree.some((domainNode) => domainNode.name === initialDomain)
				? (initialDomain ?? '')
				: (tree[0]?.name ?? '')
		);
		let activeCluster = $state(initialCluster ?? '');
		let activeJoint = $state(initialJoint ?? '');
		let activeEntityPath = $state(input.initialEntityPath ?? '');
		let activeFilePath = $state('');
		let fileContent = $state('');
		let fileError = $state('');
		let fileLoading = $state(false);
		let previewMode = $state<PreviewMode>(initialPreviewMode ?? 'file');
		let storyPreviewComponent = $state<unknown>(null);
		let storyPreviewLoading = $state(false);
		let storyPreviewError = $state('');
		// Plain cache, not reactive state: the story effect reads it without subscribing.
		const loadedStories: Record<string, unknown> = {};
		let dependencyLoading = $state(false);
		let dependencyError = $state('');
		let dependencyItems = $state<DomainDependency[]>([]);
		let dependencyTreeNodes = $state<TreeNode[]>([]);
		let selectedDependencyKey = $state('');
		let selectedDependencyFiles = $state<DomainDependencyFile[]>([]);

		const activeDomainNode = $derived(tree.find((d) => d.name === activeDomain));
		const availableDomainNames = $derived(
			tree.map((domainNode) => domainNode.name).sort((a, b) => a.localeCompare(b))
		);
		const availableClusterNames = $derived(activeDomainNode?.clusters.map((c) => c.name) ?? []);
		const activeClusterNode = $derived(
			activeDomainNode?.clusters.find((c) => c.name === activeCluster)
		);
		const activeJointNode = $derived(activeClusterNode?.joints.find((j) => j.name === activeJoint));
		const availableJointNames = $derived(activeClusterNode?.joints.map((j) => j.name) ?? []);
		const entities = $derived(activeJointNode?.entities ?? []);
		// Inside `component` the list is named after its joint instead of `Entities`.
		const listLabel = $derived(activeCluster === 'component' ? activeJoint : undefined);
		const componentJoints: readonly string[] = PLAYGROUND_DEFAULTS.componentJoints;
		// Component mode lists every component joint of the domain, largest first.
		const entityGroups = $derived.by(() => {
			const joints = activeDomainNode?.clusters.find((c) => c.name === 'component')?.joints ?? [];
			const rank = (name: string) =>
				componentJoints.includes(name) ? componentJoints.indexOf(name) : componentJoints.length;
			return [...joints]
				.sort((a, b) => rank(a.name) - rank(b.name))
				.map((joint) => ({ label: joint.name, entities: joint.entities }));
		});
		const activeEntity = $derived(entities.find((e) => e.path === activeEntityPath));
		const markdownFile = $derived(
			activeEntity?.files.find((f) => f.name === 'readme.md') ??
				activeEntity?.files.find((f) => f.name === 'index.md') ??
				null
		);
		// `index.story.ts` describes the story; a sibling `index.story.svelte` is then only its render.
		const storyFile = $derived(
			activeEntity?.files.find((f) => f.name === 'index.story.ts') ??
				activeEntity?.files.find((f) => f.name === 'index.story.svelte') ??
				null
		);
		const recipePath = $derived(
			activeCluster === 'component'
				? resolveComponentDescriptor(input.tree, activeEntityPath)?.recipeTypePath
				: undefined
		);
		const activeFamily = $derived(activeEntity?.name.split('/').at(-1) ?? '');
		const activeFamilyName = $derived(activeEntity?.name ?? '');
		const breadcrumbFile = $derived(activeFilePath ? (activeFilePath.split('/').pop() ?? '') : '');
		const activeEntityDependencyKey = $derived(activeEntity?.path.replace(/\//g, '\\') ?? '');
		const hasDependencyPreview = $derived(
			activeCluster === 'component' &&
				(activeJoint === 'atom' ||
					activeJoint === 'molecule' ||
					activeJoint === 'organism' ||
					activeJoint === 'template')
		);
		function toStoryModulePath(path: string): string {
			const normalized = path.replace(/\\/g, '/').replace(/^\/+/, '');
			const libPath = normalized.startsWith('src/lib/')
				? normalized.slice('src/lib/'.length)
				: normalized;

			return `/src/lib/${libPath}`;
		}

		const storyModulePath = $derived(storyFile ? toStoryModulePath(storyFile.path) : null);
		const previewKind = $derived.by(() => {
			if (activeFilePath.endsWith('.svg')) return 'svg';
			if (activeFilePath.endsWith('.json')) return 'json';
			return 'text';
		});
		const searchEntries = $derived.by<SearchDomainEntry[]>(() =>
			tree.flatMap((domainNode) =>
				domainNode.clusters.flatMap((clusterNode) =>
					clusterNode.joints.flatMap((jointNode) =>
						jointNode.entities.map((entity) => ({
							id: `${domainNode.name}/${clusterNode.name}/${jointNode.name}/${entity.path}`,
							domain: domainNode.name,
							cluster: clusterNode.name,
							joint: jointNode.name,
							family: entity.name,
							entityPath: entity.path,
							filePath: entity.files[0]?.path ?? '',
							searchText: [
								domainNode.name,
								clusterNode.name,
								jointNode.name,
								entity.name,
								entity.path,
								...entity.files.map((file) => file.name),
								...entity.files.map((file) => file.path)
							]
								.join(' ')
								.toLowerCase()
						}))
					)
				)
			)
		);

		$effect(() => {
			if (activeDomainNode) return;
			activeDomain = availableDomainNames[0] ?? '';
		});

		$effect(() => {
			if (!activeDomainNode) return;
			if (!activeCluster || !activeDomainNode.clusters.some((c) => c.name === activeCluster)) {
				activeCluster = activeDomainNode.clusters[0]?.name ?? '';
			}
		});

		$effect(() => {
			if (!activeClusterNode) {
				activeJoint = '';
				return;
			}
			if (!activeJoint || !activeClusterNode.joints.some((j) => j.name === activeJoint)) {
				activeJoint = activeClusterNode.joints[0]?.name ?? '';
			}
		});

		$effect(() => {
			if (entities.length === 0) {
				activeEntityPath = '';
				activeFilePath = '';
				previewMode = 'file';
				return;
			}
			if (!activeEntityPath || !entities.some((e) => e.path === activeEntityPath)) {
				const first = entities[0];
				handleEntitySelect(first.path, first.files);
			} else if (!activeFilePath) {
				const selected = entities.find((entity) => entity.path === activeEntityPath)!;
				handleEntitySelect(selected.path, selected.files);
			}
		});

		$effect(() => {
			if (!activeEntity) return;
			if (
				!activeFilePath ||
				(!activeEntity.files.some((f) => f.path === activeFilePath) &&
					activeFilePath !== recipePath)
			) {
				activeFilePath = activeEntity.files[0]?.path ?? '';
			}
		});

		$effect(() => {
			if (previewMode !== 'file' && previewMode !== 'json-tree') return;
			const path = activeFilePath;
			if (!path) {
				fileContent = '';
				fileError = '';
				fileLoading = false;
				return;
			}
			fileLoading = true;
			fileError = '';
			fetch(`/api/content?path=${encodeURIComponent(path)}`)
				.then(async (r) => {
					const p = await r.json();
					if (!r.ok) throw new Error(p.error ?? 'Preview failed');
					if (activeFilePath !== path || (previewMode !== 'file' && previewMode !== 'json-tree'))
						return;
					fileContent = p.content ?? '';
				})
				.catch((e: Error) => {
					if (activeFilePath !== path || (previewMode !== 'file' && previewMode !== 'json-tree'))
						return;
					fileContent = '';
					fileError = e.message;
				})
				.finally(() => {
					if (activeFilePath === path) fileLoading = false;
				});
		});

		$effect(() => {
			if (previewMode !== 'markdown') return;
			const path = markdownFile?.path ?? '';
			if (!path) {
				fileContent = '';
				fileError = 'Markdown file is not available for this entity.';
				fileLoading = false;
				return;
			}
			fileLoading = true;
			fileError = '';
			fetch(`/api/content?path=${encodeURIComponent(path)}`)
				.then(async (r) => {
					const p = await r.json();
					if (!r.ok) throw new Error(p.error ?? 'Preview failed');
					if (previewMode !== 'markdown' || markdownFile?.path !== path) return;
					fileContent = p.content ?? '';
				})
				.catch((e: Error) => {
					if (previewMode !== 'markdown' || markdownFile?.path !== path) return;
					fileContent = '';
					fileError = e.message;
				})
				.finally(() => {
					if (previewMode === 'markdown' && markdownFile?.path === path) fileLoading = false;
				});
		});

		$effect(() => {
			if (previewMode !== 'story') return;
			const modulePath = storyModulePath;
			const loadStory = modulePath ? storyModules[modulePath] : null;
			storyPreviewError = '';
			if (!modulePath || !loadStory) {
				storyPreviewComponent = null;
				storyPreviewLoading = false;
				storyPreviewError = 'Story playground is not available for this entity.';
				return;
			}
			// A story loaded before is shown at once: no loading frame when switching back to it.
			const loaded = loadedStories[modulePath];
			if (loaded) {
				storyPreviewComponent = loaded;
				storyPreviewLoading = false;
				return;
			}
			storyPreviewComponent = null;
			storyPreviewLoading = true;
			loadStory()
				.then((m) => {
					if (m.default) loadedStories[modulePath] = m.default;
					if (storyModulePath !== modulePath || previewMode !== 'story') return;
					storyPreviewComponent = m.default ?? null;
					if (!storyPreviewComponent)
						storyPreviewError = 'Story module does not expose a default export.';
				})
				.catch((e: Error) => {
					if (storyModulePath !== modulePath || previewMode !== 'story') return;
					storyPreviewError = e.message;
				})
				.finally(() => {
					if (storyModulePath === modulePath && previewMode === 'story')
						storyPreviewLoading = false;
				});
		});

		$effect(() => {
			if (previewMode !== 'di') return;
			if (!hasDependencyPreview || !activeEntityDependencyKey) {
				dependencyItems = [];
				dependencyTreeNodes = [];
				selectedDependencyKey = '';
				selectedDependencyFiles = [];
				dependencyError = 'DI preview is available for components only.';
				dependencyLoading = false;
				return;
			}

			const componentKey = activeEntityDependencyKey;
			const dependencyKey = selectedDependencyKey;
			dependencyLoading = true;
			dependencyError = '';
			fetch(
				`/api/di?component=${encodeURIComponent(componentKey)}&dependency=${encodeURIComponent(dependencyKey)}`
			)
				.then(async (r) => {
					const p = await r.json();
					if (!r.ok) throw new Error(p.error ?? 'DI preview failed');
					if (activeEntityDependencyKey !== componentKey || previewMode !== 'di') return;
					dependencyItems = Array.isArray(p.dependencies) ? p.dependencies : [];
					dependencyTreeNodes = Array.isArray(p.dependencyTreeNodes) ? p.dependencyTreeNodes : [];
					selectedDependencyKey = p.selectedDependencyKey ?? '';
					selectedDependencyFiles = Array.isArray(p.selectedDependencyFiles)
						? p.selectedDependencyFiles
						: [];
				})
				.catch((e: Error) => {
					if (activeEntityDependencyKey !== componentKey || previewMode !== 'di') return;
					dependencyItems = [];
					dependencyTreeNodes = [];
					selectedDependencyFiles = [];
					dependencyError = e.message;
				})
				.finally(() => {
					if (activeEntityDependencyKey === componentKey && previewMode === 'di') {
						dependencyLoading = false;
					}
				});
		});

		/** Opens an entity by its address `<domain>/<cluster>/<joint>/<family>`. */
		function openEntity(path: string) {
			const [domain, cluster, joint] = path.split('/');
			const entity = tree
				.find((d) => d.name === domain)
				?.clusters.find((c) => c.name === cluster)
				?.joints.find((j) => j.name === joint)
				?.entities.find((e) => e.path === path);
			if (!entity) return false;
			activeDomain = domain;
			activeCluster = cluster;
			activeJoint = joint;
			activeFilePath = '';
			handleEntitySelect(path, entity.files);
			return true;
		}

		/** Navigator switch: the last entity of the scope, then its configured default, then the first one. */
		function openScope(scope: { domain: string; cluster?: string; joint?: string }) {
			const target = resolvePlaygroundEntity(tree, scope, {
				remembered: input.remembered,
				defaults: PLAYGROUND_DEFAULTS.domainEntities,
				componentJoints
			});
			if (target && openEntity(target)) return;
			activeDomain = scope.domain;
			if (scope.cluster) activeCluster = scope.cluster;
			if (scope.joint) activeJoint = scope.joint;
			activeEntityPath = '';
			activeFilePath = '';
		}

		function handleModuleSelect(name: string, domains: readonly string[]) {
			const remembered = input.remembered[`module:${name}`];
			const configured = (PLAYGROUND_DEFAULTS.moduleDomains as Record<string, string>)[name];
			const domain = [remembered, configured, domains[0]].find(
				(candidate) => candidate && domains.includes(candidate)
			);
			if (domain) handleDomainSelect(domain);
		}

		function handleDomainSelect(name: string) {
			openScope({ domain: name });
		}

		function handleClusterSelect(name: string) {
			openScope({ domain: activeDomain, cluster: name });
		}

		function handleJointSelect(name: string) {
			openScope({ domain: activeDomain, cluster: activeCluster, joint: name });
		}

		function handleEntitySelect(
			path: string,
			files = entities.find((e) => e.path === path)?.files ?? []
		) {
			activeEntityPath = path;
			const md =
				files.find((f) => f.name === 'readme.md') ?? files.find((f) => f.name === 'index.md');

			if (previewMode === 'markdown') {
				if (md) {
					activeFilePath = md.path;
					return;
				}
			}

			const story =
				files.find((f) => f.name === 'index.story.ts') ??
				files.find((f) => f.name === 'index.story.svelte');
			if (story) {
				activeFilePath = story.path;
				previewMode = 'story';
				return;
			}
			if (md) {
				activeFilePath = md.path;
				previewMode = 'markdown';
				return;
			}

			const currentName = activeFilePath.split('/').pop();
			const same = currentName ? files.find((f) => f.name === currentName) : null;
			activeFilePath =
				same?.path ??
				files.find((f) => f.name === 'index.svelte')?.path ??
				files.find((f) => f.name === 'index.ts')?.path ??
				files[0]?.path ??
				'';
			previewMode = 'file';
		}

		function handleFileSelect(path: string) {
			activeFilePath = path;
			previewMode = 'file';
		}

		function handleMarkdownSelect() {
			if (!markdownFile) return;
			activeFilePath = markdownFile.path;
			previewMode = 'markdown';
		}

		function handleStorySelect() {
			if (!storyFile) return;
			activeFilePath = storyFile.path;
			previewMode = 'story';
		}

		function handleJsonTreeSelect() {
			previewMode = 'json-tree';
		}

		function handleDependencySelect(key?: string) {
			if (!hasDependencyPreview) return;
			if (key) {
				selectedDependencyKey = key;
			}
			previewMode = 'di';
		}

		function selectSearchEntry(entryId: string) {
			const entry = searchEntries.find((candidate) => candidate.id === entryId);
			if (!entry) return;

			activeDomain = entry.domain;
			activeCluster = entry.cluster;
			activeJoint = entry.joint;
			// Resolve the family from the search destination, including a different domain or joint.
			const next = tree
				.find((d) => d.name === entry.domain)
				?.clusters.find((c) => c.name === entry.cluster)
				?.joints.find((j) => j.name === entry.joint)
				?.entities.find((e) => e.path === entry.entityPath);
			handleEntitySelect(entry.entityPath, next?.files ?? []);
		}

		return {
			get mobile() {
				return mobile.current;
			},
			get drawerOpen(): typeof drawerOpen {
				return drawerOpen;
			},
			openDrawer() {
				drawerOpen = true;
			},
			closeDrawer() {
				drawerOpen = false;
			},
			selectNavigationEntity(path: string) {
				// Component mode lists several joints at once, so the entity may sit in another joint.
				if (!openEntity(path)) handleEntitySelect(path);
				drawerOpen = false;
			},
			get listLabel(): typeof listLabel {
				return listLabel;
			},
			get entityGroups(): typeof entityGroups {
				return entityGroups;
			},
			handleModuleSelect,
			openScope,
			get activeDomain(): typeof activeDomain {
				return activeDomain;
			},
			get activeCluster(): typeof activeCluster {
				return activeCluster;
			},
			get activeJoint(): typeof activeJoint {
				return activeJoint;
			},
			get activeEntityPath(): typeof activeEntityPath {
				return activeEntityPath;
			},
			get recipeFile() {
				return recipePath ? { name: 'recipe', path: recipePath } : null;
			},
			get activeFilePath(): typeof activeFilePath {
				return activeFilePath;
			},
			get fileContent(): typeof fileContent {
				return fileContent;
			},
			get fileError(): typeof fileError {
				return fileError;
			},
			get fileLoading(): typeof fileLoading {
				return fileLoading;
			},
			get previewMode(): typeof previewMode {
				return previewMode;
			},
			get storyPreviewComponent(): typeof storyPreviewComponent {
				return storyPreviewComponent;
			},
			get storyPreviewLoading(): typeof storyPreviewLoading {
				return storyPreviewLoading;
			},
			get storyPreviewError(): typeof storyPreviewError {
				return storyPreviewError;
			},
			get dependencyLoading(): typeof dependencyLoading {
				return dependencyLoading;
			},
			get dependencyError(): typeof dependencyError {
				return dependencyError;
			},
			get dependencyItems(): typeof dependencyItems {
				return dependencyItems;
			},
			get dependencyTreeNodes(): typeof dependencyTreeNodes {
				return dependencyTreeNodes;
			},
			get selectedDependencyKey(): typeof selectedDependencyKey {
				return selectedDependencyKey;
			},
			get selectedDependencyFiles(): typeof selectedDependencyFiles {
				return selectedDependencyFiles;
			},
			get availableJointNames(): typeof availableJointNames {
				return availableJointNames;
			},
			get availableClusterNames(): typeof availableClusterNames {
				return availableClusterNames;
			},
			get availableDomainNames(): typeof availableDomainNames {
				return availableDomainNames;
			},
			get entities(): typeof entities {
				return entities;
			},
			get activeEntity(): typeof activeEntity {
				return activeEntity;
			},
			get markdownFile(): typeof markdownFile {
				return markdownFile;
			},
			get storyFile(): typeof storyFile {
				return storyFile;
			},
			get activeFamily(): typeof activeFamily {
				return activeFamily;
			},
			get activeFamilyName(): typeof activeFamilyName {
				return activeFamilyName;
			},
			get breadcrumbFile(): typeof breadcrumbFile {
				return breadcrumbFile;
			},
			get previewKind(): typeof previewKind {
				return previewKind;
			},
			get hasDependencyPreview(): typeof hasDependencyPreview {
				return hasDependencyPreview;
			},
			get searchEntries(): typeof searchEntries {
				return searchEntries;
			},
			handleDomainSelect,
			handleClusterSelect,
			handleJointSelect,
			handleEntitySelect,
			handleFileSelect,
			handleMarkdownSelect,
			handleStorySelect,
			handleJsonTreeSelect,
			handleDependencySelect,
			selectSearchEntry
		};
	}
	const props = $derived(getProps());
	const registries = import.meta.glob('/modules.json', {
		eager: true,
		import: 'default'
	}) as Record<string, Record<string, { path?: string; domains: string[] }>>;
	const physicalStoryModules = import.meta.glob([
		'/src/lib/**/component/**/index.story.{svelte,ts}',
		'/modules/*/*/component/**/index.story.{svelte,ts}',
		'/modules/*/component/**/index.story.{svelte,ts}'
	]) as Record<string, () => Promise<StoryModule>>;
	const storyModules = Object.fromEntries(
		Object.entries(physicalStoryModules).map(([path, load]) => [
			path
				.replace(/^\/modules\/([^/]+)\/component\//, '/src/lib/$1/component/')
				.replace(/^\/modules\/[^/]+\//, '/src/lib/'),
			load
		])
	);
	const storageKey = PLAYGROUND_DEFAULTS.storage.lastEntities;
	const remembered: Record<string, string> = {};
	if (typeof localStorage !== 'undefined') {
		try {
			const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
			if (saved && typeof saved === 'object') {
				for (const [key, value] of Object.entries(saved)) {
					if (typeof value === 'string') remembered[key] = value;
				}
			}
		} catch {
			// Storage can be unavailable or contain an outdated value.
		}
	}
	// The tree and initial* props seed the explorer once; later navigation is internal state.
	const s = untrack(() =>
		createDomainPageState({
			tree: props['tree'],
			storyModules,
			remembered,
			initialDomain: props['initialDomain'],
			initialCluster: props['initialCluster'],
			initialJoint: props['initialJoint'],
			initialEntityPath: props['initialEntityPath'],
			initialPreviewMode: props['initialPreviewMode']
		})
	);
	// Same grouping as the sidebar's module rail, so the breadcrumb names the selected module.
	const activeModule = $derived(
		resolveModuleGroup(registries['/modules.json'] ?? {}, s.availableDomainNames).find((entry) =>
			entry.domains.includes(s.activeDomain)
		)?.name
	);
	const domainModule = (domain: string) =>
		resolveModuleGroup(registries['/modules.json'] ?? {}, s.availableDomainNames).find((entry) =>
			entry.domains.includes(domain)
		)?.name;
	// Remembers the last entity of every scope it belongs to, and the last domain of its module.
	$effect(() => {
		const path = s.activeEntityPath;
		const [domain, cluster, joint] = path.split('/');
		if (!path || !joint) return;
		remembered[domain] = path;
		remembered[`${domain}/${cluster}`] = path;
		remembered[`${domain}/${cluster}/${joint}`] = path;
		const module = untrack(() => domainModule(domain));
		if (module) remembered[`module:${module}`] = domain;
		try {
			localStorage.setItem(storageKey, JSON.stringify(remembered));
		} catch {
			// Navigation still works when browser storage is unavailable.
		}
	});
	$effect(() => {
		props['onSelectionChange']?.({
			domain: s.activeDomain,
			cluster: s.activeCluster,
			joint: s.activeJoint,
			family: s.activeFamily,
			entityPath: s.activeEntityPath,
			files: s.activeEntity?.files ?? []
		});
	});
	$effect(() => {
		// Stays visible while the next story loads, so the toolbar does not blink between stories.
		props['deviceViewportVisible'] = s.previewMode === 'story' && !s.storyPreviewError;
	});
	return {
		get s(): typeof s {
			return s;
		},
		get activeModule(): typeof activeModule {
			return activeModule;
		},
		get componentMode(): boolean {
			return props['componentMode'] ?? false;
		},
		get modules() {
			return resolveModuleGroup(registries['/modules.json'] ?? {}, s.availableDomainNames);
		}
	};
}
export default createDomainPageState;
