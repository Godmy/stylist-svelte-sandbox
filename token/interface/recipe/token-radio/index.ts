import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TokenRadioControlDefinition } from '$stylist/token/type/object/radio-control-definition';
import type { TokenTokenValue as TokenValue } from '$stylist/design-token/type/alias/token-value';

export interface RecipeTokenRadio extends ComputeIntersectAll<
	[
		{
			definition: TokenRadioControlDefinition;
			value?: TokenValue;
			onChange?: (value: TokenValue) => void;
		}
	]
> {}
