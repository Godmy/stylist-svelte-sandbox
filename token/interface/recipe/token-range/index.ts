import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TokenRangeControlDefinition } from '$stylist/token/type/object/range-control-definition';

export interface RecipeTokenRange extends ComputeIntersectAll<
	[
		{
			definition: TokenRangeControlDefinition;
			value?: number;
			onChange?: (value: number) => void;
		}
	]
> {}
