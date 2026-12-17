import { describe, expect, it } from 'vitest';
import { checkLoopbackHost } from '$stylist/domain/function/check/loopback-host';

describe('checkLoopbackHost', () => {
	it('accepts loopback host names of a local dev server', () => {
		for (const host of ['localhost', 'LOCALHOST', '127.0.0.1', '[::1]', '::1'])
			expect(checkLoopbackHost(host)).toBe(true);
	});

	it('rejects the public site and other hosts', () => {
		for (const host of ['stylist-svelte.online', 'localhost.evil.test', '127.0.0.2', '192.168.1.5', ''])
			expect(checkLoopbackHost(host)).toBe(false);
	});
});
