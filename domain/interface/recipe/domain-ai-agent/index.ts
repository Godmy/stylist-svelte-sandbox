import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeDomainAiAgent extends ComputeIntersectAll<
	[
		{
			open?: boolean;
			endpoint?: string;
			systemMessage?: string;
			selectedEntity?: {
				domain: string;
				cluster: string;
				joint: string;
				family: string;
				entityPath: string;
				files: { name: string; path: string }[];
			} | null;
			onClose?: () => void;
			class?: string;
		}
	]
> {}
