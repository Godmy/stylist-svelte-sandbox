import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';
import type { TokenControlDefinition } from '$stylist/token/type/object/token-control-definition';

export interface RecipeTokenControlBase extends ComputeIntersectAll<
	[
		{
			definition: TokenControlDefinition;
			layout?: 'stack' | 'inline';
			class?: string;
			children?: Snippet;
		}
	]
> {}
