import type { expandComponentTree } from '$stylist/domain/function/transform/expand-component-tree';

/**
 * Resolves the entity the playground opens for an address or a navigator scope.
 *
 * - `address` (`<domain>/<cluster>/<joint>/<family>`): the exact entity; when the joint or cluster
 *   is wrong, the same family elsewhere in the domain (component cluster first).
 * - scope (`domain`, optionally `cluster` and `joint`): the last entity remembered for the scope,
 *   then the configured default of the domain, then the first entity with a story, walking
 *   component joints in `componentJoints` order.
 * Returns `undefined` when nothing in the tree matches.
 */
export function resolvePlaygroundEntity(
	tree: ReturnType<typeof expandComponentTree>,
	request: { address?: string; domain?: string; cluster?: string; joint?: string },
	options: {
		remembered?: Readonly<Record<string, string>>;
		defaults?: Readonly<Record<string, string>>;
		componentJoints?: readonly string[];
	} = {}
): string | undefined {
	const entries = tree.flatMap((domain) =>
		domain.clusters.flatMap((cluster) =>
			cluster.joints.flatMap((joint) =>
				joint.entities.map((entity) => ({
					domain: domain.name,
					cluster: cluster.name,
					joint: joint.name,
					family: entity.path.split('/').slice(3).join('/'),
					path: entity.path,
					story: entity.files.some((file) => file.name.startsWith('index.story.'))
				}))
			)
		)
	);
	const exists = (path: string | undefined) => !!path && entries.some((e) => e.path === path);

	if (request.address) {
		const address = request.address.replace(/^\/+|\/+$/g, '');
		if (exists(address)) return address;
		const [domain, cluster, , ...family] = address.split('/');
		const name = family.join('/');
		const sameFamily = entries.filter((e) => e.domain === domain && e.family === name);
		const match =
			sameFamily.find((e) => e.cluster === cluster) ??
			sameFamily.find((e) => e.cluster === 'component') ??
			sameFamily[0];
		if (match) return match.path;
		if (!request.domain) request = { ...request, domain };
	}

	const { domain, cluster, joint } = request;
	if (!domain) return undefined;
	const scope = [domain, cluster, joint].filter(Boolean).join('/');
	const inScope = (path: string) => path === scope || path.startsWith(`${scope}/`);

	const remembered = options.remembered?.[scope];
	if (remembered && inScope(remembered) && exists(remembered)) return remembered;
	const configured = !cluster ? options.defaults?.[domain] : undefined;
	if (configured && exists(configured)) return configured;

	const order = options.componentJoints ?? [];
	const rank = (e: (typeof entries)[number]) => {
		const component = e.cluster === 'component';
		const jointRank = component && order.includes(e.joint) ? order.indexOf(e.joint) : order.length;
		return (component ? 0 : 1) * 1000 + jointRank * 2 + (e.story ? 0 : 1);
	};
	const candidates = entries.filter((e) => inScope(e.path));
	// Without a cluster the domain prefers components with stories; inside a scope the tree order stays.
	const ordered = cluster ? candidates : [...candidates].sort((a, b) => rank(a) - rank(b));
	return ordered[0]?.path;
}
