import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { ComponentImportRow } from '$stylist/domain/type/object/component-import-row';
import type { ComponentImportSummary } from '$stylist/domain/type/object/component-import-summary';
export interface RecipeDomainComponentImportDiagnostics extends ComputeIntersectAll<
	[
		{
			rows: ComponentImportRow[];
			summary: ComponentImportSummary;
			class?: string;
		}
	]
> {}
