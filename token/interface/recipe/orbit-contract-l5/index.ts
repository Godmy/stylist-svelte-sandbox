import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
/** L5 orbit contract view; `opened: null` lets the core button toggle it. */
export interface RecipeOrbitContractL5 extends ComputeIntersectAll<
	[
		{
			opened?: boolean | null;
			showCore?: boolean;
			showCaption?: boolean;
		}
	]
> {}
