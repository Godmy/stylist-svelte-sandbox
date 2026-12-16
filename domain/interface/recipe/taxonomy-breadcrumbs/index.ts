import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeTaxonomyBreadcrumbs extends ComputeIntersectAll<
	[
		{
			module?: string;
			domain?: string;
			cluster?: string;
			joint?: string;
			family?: string;
			file?: string;
			class?: string;
		}
	]
> {}
