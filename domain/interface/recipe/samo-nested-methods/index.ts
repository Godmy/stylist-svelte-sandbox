import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SamoMethod } from '$stylist/domain/type/object/samo-method';

export interface RecipeSamoNestedMethods extends ComputeIntersectAll<
	[
		{
			eyebrow?: string;
			title?: string;
			description?: string;
			layers?: string[];
			methods?: SamoMethod[];
			class?: string;
		}
	]
> {}
