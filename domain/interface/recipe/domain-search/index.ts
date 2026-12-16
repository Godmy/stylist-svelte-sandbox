import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { DomainSearchEntry } from '$stylist/domain/type/object/domain-search-entry';
export interface RecipeDomainSearch extends ComputeIntersectAll<
	[
		{
			entries?: DomainSearchEntry[];
			currentPath?: string;
			onSelect?: (entryId: string) => void;
			class?: string;
		}
	]
> {}
