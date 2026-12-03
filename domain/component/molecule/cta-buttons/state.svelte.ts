import type { RecipeCtaButtons } from '$stylist/domain/interface/recipe/cta-buttons';

export function createCtaButtonsState(getProps: () => RecipeCtaButtons) {
	return {
		openComponents(event: MouseEvent) {
			const callback = getProps().onComponentsOpen;
			if (!callback) return;
			event.preventDefault();
			callback();
		},
		openPlayground(event: MouseEvent) {
			const callback = getProps().onPlaygroundOpen;
			if (!callback) return;
			event.preventDefault();
			callback();
		}
	};
}
export default createCtaButtonsState;
