import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';

/** Concentric orbit stage that hosts token control nodes. */
export interface RecipeOrbitBackground extends ComputeIntersectAll<
	[
		{
			opened?: boolean;
			children?: Snippet;
		}
	]
> {}
