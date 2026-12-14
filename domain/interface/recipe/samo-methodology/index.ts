import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeSamoMethodology extends ComputeIntersectAll<
	[
		{
			navLabel?: string;
			guideLabel?: string;
			onOpenGuide?: () => void;
			class?: string;
		}
	]
> {}
