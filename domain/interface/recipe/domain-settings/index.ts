import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';

export interface RecipeDomainSettings extends ComputeIntersectAll<
	[
		{
			navigation?: Snippet;
			displaySettings?: Snippet;
			open?: boolean;
			modal?: boolean;
			iconSizes?: Record<'module' | 'domain' | 'cluster' | 'joint' | 'search', number>;
			onClose?: () => void;
			class?: string;
		}
	]
> {}
