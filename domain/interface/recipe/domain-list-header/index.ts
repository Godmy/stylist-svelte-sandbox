import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeDomainListHeader extends ComputeIntersectAll<
	[
		{
			label?: string;
			count?: number;
		}
	]
> {}
