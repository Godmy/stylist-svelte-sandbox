import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeDomainHowItWorks extends ComputeIntersectAll<
	[
		{
			onOpenLanding?: () => void;
			onBrowseComponents?: () => void;
			class?: string;
		}
	]
> {}
