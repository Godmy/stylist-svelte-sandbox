import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotDomainEntity } from '$stylist/domain/interface/slot/domain-entity';
export interface RecipeDomainList extends ComputeIntersectAll<
	[
		{
			entities?: SlotDomainEntity[];
			/** Header label of a single list, for example the active joint; defaults to `Entities`. */
			label?: string;
			/** Several labelled sections (for example component joints) instead of one list. */
			groups?: { label: string; entities: SlotDomainEntity[] }[];
			activePath?: string;
			draggable?: boolean;
			onSelect?: (path: string) => void;
			onAdd?: (path: string) => void;
			onDragStart?: (entity: SlotDomainEntity, event: DragEvent) => void;
			class?: string;
		}
	]
> {}
