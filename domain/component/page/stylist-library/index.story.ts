import StylistLibrary from '$stylist/domain/component/page/stylist-library/index.svelte';
import type { RecipeStylistLibrary } from '$stylist/domain/interface/recipe/stylist-library';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Stylist landing page assembled from the hero and methodology sections. */
export default {
	component: StylistLibrary,
	title: 'Stylist Library',
	description: 'Stylist landing page assembled from the hero and methodology sections.',
	args: { rootDomainCount: 42, storyModuleCount: 318 },
	controls: { rootDomainCount: { type: 'number' }, storyModuleCount: { type: 'number' } }
} satisfies ContractStory<RecipeStylistLibrary>;
