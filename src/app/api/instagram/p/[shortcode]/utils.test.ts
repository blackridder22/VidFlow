import { describe, it, expect } from 'vitest';
import { generateRequestBody } from './utils';
import querystring from "querystring";

describe('generateRequestBody', () => {
  it('should include a recent timestamp for __spin_t', () => {
    const shortcode = 'test_shortcode';
    const requestBody = generateRequestBody(shortcode);
    const parsedBody = querystring.parse(requestBody);
    const spinT = parsedBody['__spin_t'] as string;

    expect(spinT).toBeDefined();

    const timestamp = parseInt(spinT, 10);
    const now = Math.floor(Date.now() / 1000);

    // Allow a small difference (e.g., 5 seconds) to account for execution time
    expect(timestamp).toBeGreaterThanOrEqual(now - 5);
    expect(timestamp).toBeLessThanOrEqual(now + 5);
  });
});
