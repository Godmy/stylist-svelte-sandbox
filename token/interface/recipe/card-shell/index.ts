import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';

/** Expandable card shell of the orbit tooling panel with items and a close slot. */
export interface RecipeCardShell extends ComputeIntersectAll<
	[
		{
			expanded?: boolean;
			title?: string;
			children?: Snippet;
			close?: Snippet;
		}
	]
> {}
