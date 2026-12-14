import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TokenControlDefinition } from '$stylist/token/type/object/token-control-definition';
import type { TokenTokenValue as TokenValue } from '$stylist/design-token/type/alias/token-value';

export interface RecipeToken extends ComputeIntersectAll<
	[
		{
			definition: TokenControlDefinition;
			value?: TokenValue;
			onChange?: (value: TokenValue) => void;
		}
	]
> {}
