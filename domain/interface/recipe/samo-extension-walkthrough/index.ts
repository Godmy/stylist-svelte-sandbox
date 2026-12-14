import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SamoExtensionStep } from '$stylist/domain/type/object/samo-extension-step';

export interface RecipeSamoExtensionWalkthrough extends ComputeIntersectAll<
	[
		{
			eyebrow?: string;
			title?: string;
			description?: string;
			task?: string;
			steps?: SamoExtensionStep[];
			class?: string;
		}
	]
> {}
