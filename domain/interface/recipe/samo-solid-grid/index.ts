import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SamoPrinciple } from '$stylist/domain/type/object/samo-principle';

export interface RecipeSamoSolidGrid extends ComputeIntersectAll<
	[
		{
			eyebrow?: string;
			title?: string;
			description?: string;
			principles?: SamoPrinciple[];
			note?: string;
			class?: string;
		}
	]
> {}
