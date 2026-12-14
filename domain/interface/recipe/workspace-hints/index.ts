import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeWorkspaceHints extends ComputeIntersectAll<
	[
		{
			/** Selector of the area whose labelled controls get hints. */
			root?: string;
		}
	]
> {}
