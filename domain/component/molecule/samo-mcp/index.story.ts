import SamoMcp from '$stylist/domain/component/molecule/samo-mcp/index.svelte';
import type { RecipeSamoMcp } from '$stylist/domain/interface/recipe/samo-mcp';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: SamoMcp,
	title: 'MCP connection guide',
	description:
		'The landing methodology chapter: public MCP tools, connection endpoint and a practical request.',
	args: {
		title: 'The library, in your assistant’s context.',
		endpoint: 'https://stylist-svelte.online/mcp'
	},
	controls: { title: { type: 'text' }, endpoint: { type: 'text' } }
} satisfies ContractStory<RecipeSamoMcp>;
