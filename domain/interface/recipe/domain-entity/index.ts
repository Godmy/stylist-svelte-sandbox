import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeDomainEntity extends ComputeIntersectAll<
	[
		{
			name: string;
			path: string;
			fileCount?: number;
			active?: boolean;
			draggable?: boolean;
			onSelect?: (path: string) => void;
			onAdd?: (path: string) => void;
			onDragStart?: (event: DragEvent) => void;
		}
	]
> {}
