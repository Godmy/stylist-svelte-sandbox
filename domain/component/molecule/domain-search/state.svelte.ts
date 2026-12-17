import type { RecipeDomainSearch } from '$stylist/domain/interface/recipe/domain-search';

export function createDomainSearchState(getProps: () => RecipeDomainSearch) {
	const props = $derived(getProps());
	let open = $state(false);
	let query = $state('');
	let pathCopied = $state(false);
	let copyResetTimeout: ReturnType<typeof setTimeout> | undefined;

	const filteredEntries = $derived.by(() => {
		const normalizedQuery = query.trim().toLowerCase();
		const entries = props.entries ?? [];

		if (!normalizedQuery) {
			return [];
		}

		return entries
			.map((entry) => {
				let score = 0;

				if (entry.family.toLowerCase() === normalizedQuery) score += 100;
				if (entry.entityPath.toLowerCase() === normalizedQuery) score += 90;
				if (entry.family.toLowerCase().startsWith(normalizedQuery)) score += 60;
				if (entry.entityPath.toLowerCase().includes(normalizedQuery)) score += 40;
				if (entry.searchText.includes(normalizedQuery)) score += 20;

				return { entry, score };
			})
			.filter((item) => item.score > 0)
			.sort(
				(left, right) =>
					right.score - left.score ||
					left.entry.entityPath.length - right.entry.entityPath.length ||
					left.entry.entityPath.localeCompare(right.entry.entityPath)
			)
			.slice(0, 24)
			.map((item) => item.entry);
	});

	// Modules and domains whose name starts with the query, listed above the entities.
	const filteredScopes = $derived.by(() => {
		const normalizedQuery = query.trim().toLowerCase();
		if (!normalizedQuery) return [];
		return (props.scopes ?? [])
			.filter((scope) => scope.name.toLowerCase().startsWith(normalizedQuery))
			.sort(
				(left, right) =>
					Number(right.name.toLowerCase() === normalizedQuery) -
						Number(left.name.toLowerCase() === normalizedQuery) ||
					(left.kind === right.kind ? 0 : left.kind === 'module' ? -1 : 1) ||
					left.name.localeCompare(right.name)
			)
			.slice(0, 6);
	});

	function closeSearch(): void {
		open = false;
		query = '';
	}

	function handleSelect(entryId: string): void {
		props.onSelect?.(entryId);
		closeSearch();
	}

	function handleScopeSelect(scope: { kind: 'module' | 'domain'; name: string }): void {
		props.onScopeSelect?.(scope);
		closeSearch();
	}

	/** Enter: a module or domain named in full opens its default address, otherwise the best match. */
	function handleKeydown(event: KeyboardEvent): void {
		if (event.key !== 'Enter' || event.isComposing || !query.trim()) return;
		const normalizedQuery = query.trim().toLowerCase();
		const scope =
			(props.scopes ?? []).find(
				(candidate) => candidate.kind === 'module' && candidate.name.toLowerCase() === normalizedQuery
			) ??
			(props.scopes ?? []).find((candidate) => candidate.name.toLowerCase() === normalizedQuery);
		if (scope) {
			event.preventDefault();
			handleScopeSelect(scope);
			return;
		}
		const entry = filteredEntries[0];
		if (entry) {
			event.preventDefault();
			handleSelect(entry.id);
		}
	}

	async function handleCopyPath(): Promise<void> {
		if (!props.currentPath) return;
		await navigator.clipboard.writeText(props.currentPath);
		pathCopied = true;
		clearTimeout(copyResetTimeout);
		copyResetTimeout = setTimeout(() => (pathCopied = false), 1600);
	}

	return {
		get open() {
			return open;
		},
		set open(value: boolean) {
			open = value;
		},
		get query() {
			return query;
		},
		set query(value: string) {
			query = value;
		},
		get pathCopied() {
			return pathCopied;
		},
		get filteredEntries() {
			return filteredEntries;
		},
		get filteredScopes() {
			return filteredScopes;
		},
		handleSelect,
		handleScopeSelect,
		handleKeydown,
		handleCopyPath
	};
}

export default createDomainSearchState;
