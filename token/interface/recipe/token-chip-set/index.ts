import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeTokenChipSet extends ComputeIntersectAll<
	[
		{
			title: string;
			tokens: readonly string[];
			value?: string;
			class?: string;
			dedupe?: boolean;
			onSelect?: (token: string) => void;
		}
	]
> {}
