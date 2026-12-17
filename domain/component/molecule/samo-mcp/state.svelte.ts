import type { RecipeSamoMcp } from '$stylist/domain/interface/recipe/samo-mcp';
import { checkLoopbackHost } from '$stylist/domain/function/check/loopback-host';

/** Local workspace mode: the explicit `local` prop, else a page served from a loopback host. */
export default function stateSamoMcp(getProps: () => RecipeSamoMcp) {
	const props = $derived(getProps());
	let detected = $state(false);
	$effect(() => {
		if (typeof window !== 'undefined') detected = checkLoopbackHost(window.location.hostname);
	});
	const local = $derived(props.local ?? detected);
	return {
		get local() {
			return local;
		}
	};
}
