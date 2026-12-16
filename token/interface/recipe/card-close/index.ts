import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
/** Floating close affordance of an expanded orbit card. */
export interface RecipeCardClose extends ComputeIntersectAll<
	[
		{
			expanded?: boolean;
			onClick?: () => void;
		}
	]
> {}
