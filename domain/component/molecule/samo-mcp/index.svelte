<script lang="ts">
	import BaseIcon from '$stylist/svg/component/atom/icon/index.svelte';
	import type { RecipeSamoMcp } from '$stylist/domain/interface/recipe/samo-mcp';
	import stateSamoMcp from '$stylist/domain/component/molecule/samo-mcp/state.svelte';

	let props: RecipeSamoMcp = $props();
	const title = $derived(props.title ?? 'The library, in your assistant’s context.');
	const endpoint = $derived(props.endpoint ?? 'https://stylist-svelte.online/mcp');
	const localEndpoint = $derived(props.localEndpoint ?? 'http://localhost:5183/mcp');
	const className = $derived(props.class ?? '');
	const state = stateSamoMcp(() => props);
</script>

<section class={`samo-mcp ${className}`} aria-label="Use MCP">
	<div class="mcp-intro">
		<div class="mcp-copy">
			<span class="mcp-eyebrow"
				><BaseIcon name="code" size={20} /> MCP · Model Context Protocol</span
			>
			<h2>{title}</h2>
			<p class="mcp-lead">
				Let your coding assistant discover Stylist components, read their source, and work from real
				contracts and stories.
			</p>
			<p>
				The same domain addresses that make the library readable for people give an assistant a
				precise way to find what it needs. MCP connects that catalog to your editor or AI client.
			</p>
			<ul class="mcp-badges" aria-label="Access">
				<li>Public catalog</li>
				<li>Read-only</li>
				<li>No sign-in</li>
			</ul>
		</div>
		<div class="mcp-connection">
			<span class="mcp-panel-label">Connect to Stylist</span>
			<h3>One endpoint. Five tools.</h3>
			<p>
				Add a remote MCP server in your client. Choose <strong>Streamable HTTP</strong> and paste this
				address:
			</p>
			<code class="mcp-endpoint">{endpoint}</code>
			<dl class="mcp-connection-facts">
				<div>
					<dt>Transport</dt>
					<dd>Streamable HTTP</dd>
				</div>
				<div>
					<dt>Authentication</dt>
					<dd>Not required</dd>
				</div>
			</dl>
			<p class="mcp-local">
				Working with a local checkout? Run <code>yarn dev</code> and use
				<code>{localEndpoint}</code>: it adds the full workspace catalog and the coordinator of
				agent work.
			</p>
		</div>
	</div>

	<div class="mcp-tools">
		<div class="mcp-tools-heading">
			<h3>What your assistant can read</h3>
			<p>Find an entity, inspect its contract, then request only the source it needs.</p>
		</div>
		<dl class="mcp-tool-list">
			<div>
				<dt>get_library_info</dt>
				<dd>Library version, catalog revision, architecture and import rules.</dd>
			</div>
			<div>
				<dt>search_entities</dt>
				<dd>Components, recipes, functions, types and tokens, filtered by domain and role.</dd>
			</div>
			<div>
				<dt>get_entity</dt>
				<dd>Logical address, module ownership, available files and preview links.</dd>
			</div>
			<div>
				<dt>read_entity_file</dt>
				<dd>Public source and documentation, with line-by-line pagination.</dd>
			</div>
			<div>
				<dt>get_component_context</dt>
				<dd>Component, story, state and contracts found in its actual imports.</dd>
			</div>
		</dl>
	</div>

	<div class="mcp-workflow">
		<div>
			<span class="mcp-step-label">Connect</span>
			<h3>Add the remote server</h3>
			<p>
				Use the endpoint above in an MCP-compatible client. Enable the Stylist tools for your
				conversation.
			</p>
		</div>
		<div>
			<span class="mcp-step-label">Explore</span>
			<h3>Ask about a component</h3>
			<p>
				“Find the base button. Read its props contract and story, then show an example with a
				loading state.”
			</p>
		</div>
		<div>
			<span class="mcp-step-label">Build</span>
			<h3>Use the actual contract</h3>
			<p>
				Your assistant follows source imports and working examples. Open the returned playground
				link to review the component.
			</p>
		</div>
	</div>
	{#if state.local}
		<div class="mcp-tools mcp-workspace" aria-label="Local workspace MCP">
			<div class="mcp-tools-heading">
				<span class="mcp-step-label">Local dev server</span>
				<h3>This site is also the coordinator</h3>
				<p>
					On <code>yarn dev</code>, <code>{localEndpoint}</code> serves the full workspace catalog,
					private modules included, and coordinates agent work: tasks, original requests, leases
					on library parts and messages, stored in <code>.local/coordination.sqlite</code>. It
					answers only loopback requests and never exists on the public site. Projects outside the
					workspace register once and lease paths under their own root.
				</p>
				<p>
					Connect agents once, for every folder: Claude Code
					<code>claude mcp add --transport http --scope user stylist-workspace {localEndpoint}</code>;
					Codex: a <code>[mcp_servers.stylist-workspace]</code> table with
					<code>url = "{localEndpoint}"</code> in <code>~/.codex/config.toml</code>.
				</p>
			</div>
			<dl class="mcp-tool-list">
				<div>
					<dt>coordinator_status</dt>
					<dd>Who coordinates, open works and registered projects. Call it first.</dd>
				</div>
				<div>
					<dt>coordinator_begin</dt>
					<dd>
						Before the first change: records the user’s exact request as a task, leases the paths
						you will edit and keeps the session alive.
					</dd>
				</div>
				<div>
					<dt>coordinator_check</dt>
					<dd>After an interruption: are the leases still held, did the task change elsewhere.</dd>
				</div>
				<div>
					<dt>coordinator_extend</dt>
					<dd>More paths for the same work, without moving the task.</dd>
				</div>
				<div>
					<dt>coordinator_finish</dt>
					<dd>Outcome, changed paths and checks actually run; closed, acceptance or deferred.</dd>
				</div>
				<div>
					<dt>coordinator_tasks · coordinator_task</dt>
					<dd>Open tasks and one task with its original request and history.</dd>
				</div>
				<div>
					<dt>coordinator_sessions</dt>
					<dd>Live sessions and leases: who holds what when begin answers 409.</dd>
				</div>
				<div>
					<dt>coordinator_message · coordinator_inbox</dt>
					<dd>Messages between sessions of a project.</dd>
				</div>
				<div>
					<dt>coordinator_register_project</dt>
					<dd>Coordinate a project outside the workspace by its id and absolute root.</dd>
				</div>
			</dl>
		</div>
	{/if}

	<p class="mcp-note">
		MCP describes the catalog shipped with this website. Check candidate imports against your
		installed npm version. Stories are examples; TypeScript props are not fully evaluated, and
		longer files can be read separately. Website sign-in does not expand MCP access.
	</p>
</section>

<style>
	.samo-mcp {
		--mcp-accent: var(--color-success-500, #10b981);
		display: grid;
		gap: clamp(1.5rem, 3vw, 2.5rem);
		color: var(--color-text-primary);
	}
	.mcp-intro {
		display: grid;
		gap: clamp(1.5rem, 4vw, 3rem);
		align-items: center;
	}
	.mcp-eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--mcp-accent);
		font-size: 0.875rem;
		font-weight: 700;
	}
	h2 {
		margin: 1rem 0;
		font-size: clamp(2rem, 4vw, 3rem);
		font-weight: 900;
		line-height: 1.12;
		letter-spacing: -0.035em;
	}
	p {
		margin: 0.75rem 0 0;
		line-height: 1.65;
		color: var(--color-text-secondary);
	}
	.mcp-lead {
		font-size: 1.125rem;
		color: var(--color-text-primary);
	}
	.mcp-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		list-style: none;
		padding: 0;
		margin: 1.5rem 0 0;
	}
	.mcp-badges li {
		border: 1px solid color-mix(in srgb, var(--mcp-accent) 30%, var(--color-border-primary));
		background: color-mix(in srgb, var(--mcp-accent) 8%, transparent);
		padding: 0.4rem 0.8rem;
		border-radius: 999px;
		font-size: 0.875rem;
	}
	.mcp-connection {
		min-width: 0;
		border: 1px solid #254c48;
		border-radius: 28px;
		padding: clamp(1.25rem, 3vw, 2rem);
		color: #f0fdfa;
		background: radial-gradient(ellipse at top right, #0d5146 0%, transparent 65%), #0b1720;
		box-shadow: 0 24px 60px -40px #059669;
	}
	.mcp-panel-label {
		color: #6ee7b7;
		font-size: 0.875rem;
		font-weight: 700;
	}
	h3 {
		margin: 0.6rem 0 0;
		font-size: 1.25rem;
		line-height: 1.35;
	}
	.mcp-connection p {
		color: #cbd5e1;
	}
	.mcp-endpoint {
		display: block;
		margin: 1.5rem 0;
		padding: 1rem;
		border: 1px solid #345d57;
		border-radius: 12px;
		background: #071018;
		color: #a7f3d0;
		overflow-wrap: anywhere;
		font-size: 0.9375rem;
		line-height: 1.6;
		user-select: all;
	}
	.mcp-connection-facts {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 2rem;
		margin: 0;
	}
	.mcp-connection-facts dt {
		color: #94a3b8;
		font-size: 0.875rem;
	}
	.mcp-connection-facts dd {
		margin: 0.2rem 0 0;
		font-weight: 600;
	}
	.mcp-local {
		font-size: 0.875rem;
		border-top: 1px solid #254c48;
		padding-top: 1rem;
	}
	.mcp-local code {
		overflow-wrap: anywhere;
		color: #a7f3d0;
	}
	.mcp-tools {
		border: 1px solid var(--color-border-primary);
		border-radius: 28px;
		background: color-mix(in srgb, var(--color-background-primary) 94%, white 6%);
		overflow: hidden;
	}
	.mcp-tools-heading {
		padding: 1.5rem clamp(1.25rem, 3vw, 2rem);
	}
	.mcp-tools-heading h3 {
		margin: 0;
	}
	.mcp-tool-list {
		margin: 0;
		display: grid;
	}
	.mcp-tool-list > div {
		padding: 1.25rem clamp(1.25rem, 3vw, 2rem);
		border-top: 1px solid var(--color-border-primary);
	}
	.mcp-tool-list dt {
		font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
		font-size: 0.9375rem;
		font-weight: 700;
		overflow-wrap: anywhere;
	}
	.mcp-tool-list dd {
		margin: 0.4rem 0 0;
		line-height: 1.6;
		color: var(--color-text-secondary);
	}
	.mcp-workspace {
		border-color: color-mix(in srgb, var(--mcp-accent) 45%, var(--color-border-primary));
	}
	.mcp-workspace code {
		overflow-wrap: anywhere;
		font-size: 0.875rem;
	}
	.mcp-workflow {
		display: grid;
		gap: 1rem;
	}
	.mcp-workflow > div {
		padding: 1.5rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 24px;
		background: color-mix(in srgb, var(--mcp-accent) 5%, var(--color-background-primary));
	}
	.mcp-step-label {
		color: var(--mcp-accent);
		font-size: 0.875rem;
		font-weight: 700;
	}
	.mcp-note {
		margin: 0;
		font-size: 0.875rem;
		max-width: 76rem;
	}
	@media (min-width: 900px) {
		.mcp-intro {
			grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
		}
		.mcp-workflow {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
		.mcp-tool-list > div {
			display: grid;
			grid-template-columns: 16rem 1fr;
			gap: 1.5rem;
		}
		.mcp-tool-list dd {
			margin: 0;
		}
	}
</style>
