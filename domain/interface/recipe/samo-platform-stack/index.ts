import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SamoMethodLevel } from '$stylist/domain/type/object/samo-method-level';

export interface RecipeSamoPlatformStack extends ComputeIntersectAll<
	[
		{
			eyebrow?: string;
			title?: string;
			description?: string;
			layers?: SamoMethodLevel[];
			modules?: SamoMethodLevel[];
			shipped?: string[];
			excluded?: string[];
			class?: string;
		}
	]
> {}
