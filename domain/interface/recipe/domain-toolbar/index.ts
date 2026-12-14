import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TokenOrientation } from '$stylist/layout/type/alias/orientation';
export interface RecipeDomainToolbar extends ComputeIntersectAll<
	[
		{
			active?: string;
			domains?: readonly string[];
			orientation?: TokenOrientation;
			showLabel?: boolean;
			onSelect?: (name: string) => void;
			class?: string;
		}
	]
> {}
