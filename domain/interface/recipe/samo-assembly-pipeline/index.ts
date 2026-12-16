import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SamoCluster } from '$stylist/domain/type/object/samo-cluster';

export interface RecipeSamoAssemblyPipeline extends ComputeIntersectAll<
	[
		{
			eyebrow?: string;
			title?: string;
			description?: string;
			clusters?: SamoCluster[];
			note?: string;
			class?: string;
		}
	]
> {}
