import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SamoFlowStep } from '$stylist/domain/type/object/samo-flow-step';

export interface RecipeSamoChangeFlow extends ComputeIntersectAll<
	[
		{
			eyebrow?: string;
			title?: string;
			description?: string;
			steps?: SamoFlowStep[];
			note?: string;
			class?: string;
		}
	]
> {}
