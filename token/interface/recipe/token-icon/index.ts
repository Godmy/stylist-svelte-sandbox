import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
/** Icon token selector: one value from a visual icon set. */
export interface RecipeTokenIcon extends ComputeIntersectAll<
	[
		{
			title?: string;
			icons?: readonly string[];
			value?: string;
			class?: string;
			onSelect?: (icon: string) => void;
		}
	]
> {}
