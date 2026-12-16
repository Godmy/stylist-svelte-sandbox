import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { DomainFileMetric } from '$stylist/domain/type/object/domain-file-metric';
export interface RecipeDomainFileDomainGrid extends ComputeIntersectAll<
	[
		{
			domains: DomainFileMetric[];
			class?: string;
		}
	]
> {}
