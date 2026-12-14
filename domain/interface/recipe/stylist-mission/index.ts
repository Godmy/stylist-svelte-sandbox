import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeStylistMission extends ComputeIntersectAll<
	[
		{
			badgeText?: string;
			title?: string;
			description?: string;
			primaryLabel?: string;
			primaryHref?: string;
			secondaryLabel?: string;
			secondaryHref?: string;
			onPrimaryOpen?: () => void;
			onSecondaryOpen?: () => void;
			class?: string;
		}
	]
> {}
