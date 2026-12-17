/**
 * Every default of the playground in one place: the start address, panel sizes, preview widths,
 * the navigator's default addresses and the browser storage keys.
 *
 * Addresses follow the playground URL standard `/playground/<domain>/<cluster>/<joint>/<family>`;
 * an entity address is the part after `/playground/`.
 */
export const PLAYGROUND_DEFAULTS = {
	/** Base path of the playground screen. */
	route: '/playground',
	/** Opened at start when the URL names no entity. */
	startEntity: 'tree/component/organism/catalog',
	previewMode: 'story',
	/** Component mode hides the cluster and joint panels and lists component joints together. */
	componentMode: false,
	/** Joint order of component lists, largest first. */
	componentJoints: ['page', 'template', 'organism', 'molecule', 'atom'],
	iconSizes: { module: 32, domain: 32, cluster: 24, joint: 24, search: 24 },
	storyWidths: { mobile: 375, tablet: 768, desktop: 1440, fullscreen: null },
	/**
	 * Navigator defaults: where a module or domain opens the first time.
	 * After that the user's last choice inside the module or domain wins.
	 * A module or domain missing here opens its first domain or its first component with a story.
	 */
	moduleDomains: {
		information: 'tree',
		'design-system': 'html',
		management: 'portfolio',
		sandbox: 'domain'
	},
	domainEntities: {
		tree: 'tree/component/organism/catalog',
		html: 'html/component/atom/h1',
		portfolio: 'portfolio/component/organism/portfolio',
		domain: 'domain/component/page/stylist-playground'
	},
	storage: {
		iconSizes: 'stylist-domain-icon-sizes',
		componentMode: 'stylist-playground-component-mode',
		lastEntities: 'stylist-playground-last-entities'
	}
} as const;
