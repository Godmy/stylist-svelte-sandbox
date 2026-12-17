/** True for a loopback host name: the page is served by a local dev server, not the public site. */
export function checkLoopbackHost(hostname: string): boolean {
	return ['localhost', '127.0.0.1', '[::1]', '::1'].includes(hostname.toLowerCase());
}
