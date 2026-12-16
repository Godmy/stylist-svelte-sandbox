import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TypeDomainTreeInput } from '$stylist/domain/type/alias/domain-tree-input';
import type { DeviceFrameViewport } from '$stylist/domain/type/alias/device-frame-viewport';
import type { Snippet } from 'svelte';

export interface RecipeDomainExplorer extends ComputeIntersectAll<
	[
		{
			menu?: Snippet;
			tree: TypeDomainTreeInput;
			initialDomain?: string;
			initialCluster?: string;
			initialJoint?: string;
			initialEntityPath?: string;
			initialPreviewMode?: 'file' | 'markdown' | 'story' | 'json-tree' | 'di';
			onSelectionChange?: (selection: {
				domain: string;
				cluster: string;
				joint: string;
				family: string;
				entityPath: string;
				files: { name: string; path: string }[];
			}) => void;
			storyDevice?: DeviceFrameViewport;
			storyWidth?: number | null;
			fullscreen?: boolean;
			deviceViewportVisible?: boolean;
			class?: string;
		}
	]
> {}
