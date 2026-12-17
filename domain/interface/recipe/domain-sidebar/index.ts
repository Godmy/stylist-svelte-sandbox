import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotDomainEntity } from '$stylist/domain/interface/slot/domain-entity';
export interface RecipeDomainSidebar extends ComputeIntersectAll<
	[
		{
			activeDomain?: string;
			activeCluster?: string;
			activeJoint?: string;
			availableDomains?: readonly string[];
			availableClusters?: readonly string[];
			availableJoints?: readonly string[];
			entities?: SlotDomainEntity[];
			/** Header label of the entity list, for example the active joint. */
			listLabel?: string;
			/** Component mode: no cluster and joint panels; `entityGroups` are listed instead. */
			componentMode?: boolean;
			entityGroups?: { label: string; entities: SlotDomainEntity[] }[];
			activeEntityPath?: string;
			draggableEntities?: boolean;
			/** A module button; without it the module opens its first domain through `onDomainSelect`. */
			onModuleSelect?: (name: string, domains: readonly string[]) => void;
			onDomainSelect?: (name: string) => void;
			onClusterSelect?: (name: string) => void;
			onJointSelect?: (name: string) => void;
			onEntitySelect?: (path: string) => void;
			onEntityAdd?: (path: string) => void;
			onEntityDragStart?: (entity: SlotDomainEntity, event: DragEvent) => void;
			class?: string;
		}
	]
> {}
