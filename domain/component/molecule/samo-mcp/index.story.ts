import SamoMcp from '$stylist/domain/component/molecule/samo-mcp/index.svelte';
import type { RecipeSamoMcp } from '$stylist/domain/interface/recipe/samo-mcp';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: SamoMcp,
	title: 'MCP connection guide',
	description:
		'The landing methodology chapter: public MCP tools, connection endpoint and a practical request. On a local dev server it adds the workspace section: full catalog and coordinator tools.',
	args: {
		title: 'The library, in your assistant’s context.',
		endpoint: 'https://stylist-svelte.online/mcp',
		localEndpoint: 'http://localhost:5183/mcp'
	},
	controls: {
		title: { type: 'text' },
		endpoint: { type: 'text' },
		localEndpoint: { type: 'text' },
		local: {
			type: 'boolean',
			description: 'Force the local workspace section; detected from a loopback host when unset.'
		}
	},
	presets: {
		'Public site': { local: false },
		'Local dev server': { local: true }
	}
} satisfies ContractStory<RecipeSamoMcp>;
