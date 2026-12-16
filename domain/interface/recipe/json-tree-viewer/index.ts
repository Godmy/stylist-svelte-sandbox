import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeJsonTreeViewer extends ComputeIntersectAll<
	[
		{
			content?: string;
			class?: string;
		}
	]
> {}
