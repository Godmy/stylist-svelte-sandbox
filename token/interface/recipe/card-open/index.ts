import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
/** Seed button that toggles the orbit panel; positioned by `style`. */
export interface RecipeCardOpen extends ComputeIntersectAll<
	[
		{
			orbitOpen?: boolean;
			dragging?: boolean;
			style?: string;
			onPointerDown?: (event: PointerEvent) => void;
			onClick?: () => void;
		}
	]
> {}
