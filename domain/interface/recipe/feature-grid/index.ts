import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { FeatureGridItem } from '$stylist/domain/type/object/feature-grid-item';
export interface RecipeFeatureGrid extends ComputeIntersectAll<
	[
		{
			title?: string;
			subtitle?: string;
			features?: FeatureGridItem[];
			class?: string;
		}
	]
> {}
