import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TypeDomainComponentDescriptor } from '$stylist/domain/type/object/domain-component-descriptor';

/** Orbit panel that summarizes the projection of one component descriptor. */
export interface RecipeDomainDescriptorPanel extends ComputeIntersectAll<
	[
		{
			descriptor: TypeDomainComponentDescriptor;
			class?: string;
		}
	]
> {}
