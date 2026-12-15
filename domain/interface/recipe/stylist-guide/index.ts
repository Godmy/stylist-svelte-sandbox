import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeStylistGuide extends ComputeIntersectAll<
	[
		{
			onOpenLanding?: () => void;
			onBrowseComponents?: () => void;
			class?: string;
		}
	]
> {}
