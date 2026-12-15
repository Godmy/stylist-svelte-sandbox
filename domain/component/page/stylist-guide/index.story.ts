import StylistGuide from '$stylist/domain/component/page/stylist-guide/index.svelte';
import type { RecipeStylistGuide } from '$stylist/domain/interface/recipe/stylist-guide';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Stylist methodology and workflow guide. */
export default {
	component: StylistGuide,
	title: 'StylistGuide',
	description:
		'Stylist methodology and workflow guide, opened from the question-mark menu button.',
	args: {}
} satisfies ContractStory<RecipeStylistGuide>;
