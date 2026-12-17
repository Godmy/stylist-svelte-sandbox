import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotClass } from '$stylist/theme/interface/slot/class';

export interface RecipeSamoMcp extends ComputeIntersectAll<[SlotClass]> {
	title?: string;
	endpoint?: string;
	/** Local dev endpoint: full workspace catalog and the coordinator of agent work. */
	localEndpoint?: string;
	/** Show the local workspace section; detected from a loopback page host when omitted. */
	local?: boolean;
}
