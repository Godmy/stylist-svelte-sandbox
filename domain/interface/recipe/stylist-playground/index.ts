import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TypeDomainScreen } from '$stylist/domain/type/alias/domain-screen';
import type { TypeDomainTreeInput } from '$stylist/domain/type/alias/domain-tree-input';
import type { Snippet } from 'svelte';
export interface RecipeStylistPlayground extends ComputeIntersectAll<
	[
		{
			tree?: TypeDomainTreeInput;
			initialScreen?: TypeDomainScreen;
			/** Optional host routing; standalone stories keep local navigation. */
			route?: string;
			/** `replace` asks the host to swap the current history entry (canonical address). */
			onNavigate?: (url: string, options?: { replace?: boolean }) => void;
			/** Entity address opened by a bare `/playground`; defaults to `PLAYGROUND_DEFAULTS.startEntity`. */
			startEntity?: string;
			/** Optional host-owned fragment; the public shell never imports private tools. */
			reports?: Snippet;
			initialDomain?: string;
			initialCluster?: string;
			initialJoint?: string;
			initialPreviewMode?: 'file' | 'markdown' | 'story' | 'json-tree' | 'di';
			class?: string;
		}
	]
> {}
