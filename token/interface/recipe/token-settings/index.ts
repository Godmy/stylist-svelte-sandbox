import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TOKEN_SETTING } from '$stylist/token/const/object/token-setting';

/** Registry browser of the token settings with search, domain filter and columns. */
export interface RecipeTokenSettings extends ComputeIntersectAll<
	[
		{
			settings?: typeof TOKEN_SETTING;
			title?: string;
			columns?: number;
			showColumnControl?: boolean;
		}
	]
> {}
