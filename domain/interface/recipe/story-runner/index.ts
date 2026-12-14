import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeStoryRunner extends ComputeIntersectAll<
	[
		{
			compact?: boolean;
			class?: string;
		}
	]
> {}
