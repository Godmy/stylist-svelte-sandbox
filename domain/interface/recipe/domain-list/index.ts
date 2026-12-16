import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotDomainEntity } from '$stylist/domain/interface/slot/domain-entity';
export interface RecipeDomainList extends ComputeIntersectAll<
	[
		{
			entities?: SlotDomainEntity[];
			activePath?: string;
			draggable?: boolean;
			onSelect?: (path: string) => void;
			onAdd?: (path: string) => void;
			onDragStart?: (entity: SlotDomainEntity, event: DragEvent) => void;
			class?: string;
		}
	]
> {}
