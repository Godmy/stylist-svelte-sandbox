import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotClass } from '$stylist/theme/interface/slot/class';

export interface RecipeSamoMcp extends ComputeIntersectAll<[SlotClass]> {
	title?: string;
	endpoint?: string;
}
