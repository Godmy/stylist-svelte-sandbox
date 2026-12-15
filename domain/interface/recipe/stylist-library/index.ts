import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeStylistLibrary extends ComputeIntersectAll<
	[
		{
			rootDomainCount?: number;
			storyModuleCount?: number;
			onBrowseComponents?: () => void;
			onOpenPlayground?: () => void;
			onOpenWorkspace?: () => void;
			onOpenGuide?: () => void;
			class?: string;
		}
	]
> {}
