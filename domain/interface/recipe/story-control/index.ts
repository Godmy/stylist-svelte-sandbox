import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotStoryControl } from '$stylist/html/interface/slot/story-control';
export interface RecipeStoryControl extends ComputeIntersectAll<
	[
		{
			name: string;
			control: SlotStoryControl;
			value?: unknown;
			onChange?: (value: unknown) => void;
			/** The control is inferred from the arg value, not declared by the story. */
			auto?: boolean;
			class?: string;
		}
	]
> {}
