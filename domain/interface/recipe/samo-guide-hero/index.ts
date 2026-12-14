import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SamoChapter } from '$stylist/domain/type/object/samo-chapter';

export interface RecipeSamoGuideHero extends ComputeIntersectAll<
	[
		{
			eyebrow?: string;
			title?: string;
			titleAccent?: string;
			description?: string;
			terminalLines?: string[];
			chapters?: SamoChapter[];
			class?: string;
		}
	]
> {}
