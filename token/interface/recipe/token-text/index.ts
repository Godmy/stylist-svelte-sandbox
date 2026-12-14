import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TokenTextControlDefinition } from '$stylist/token/type/object/text-control-definition';

export interface RecipeTokenText extends ComputeIntersectAll<
	[
		{
			definition: TokenTextControlDefinition;
			value?: string;
			placeholder?: string;
			onChange?: (value: string) => void;
		}
	]
> {}
