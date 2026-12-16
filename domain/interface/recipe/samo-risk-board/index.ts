import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SamoRisk } from '$stylist/domain/type/object/samo-risk';

export interface RecipeSamoRiskBoard extends ComputeIntersectAll<
	[
		{
			eyebrow?: string;
			title?: string;
			description?: string;
			risks?: SamoRisk[];
			class?: string;
		}
	]
> {}
