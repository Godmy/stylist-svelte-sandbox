import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { DomainSearchEntry } from '$stylist/domain/type/object/domain-search-entry';
export interface RecipeDomainSearch extends ComputeIntersectAll<
	[
		{
			entries?: DomainSearchEntry[];
			/** Modules and domains the query can name; Enter on a full name opens its default address. */
			scopes?: { kind: 'module' | 'domain'; name: string }[];
			currentPath?: string;
			onSelect?: (entryId: string) => void;
			onScopeSelect?: (scope: { kind: 'module' | 'domain'; name: string }) => void;
			class?: string;
		}
	]
> {}
