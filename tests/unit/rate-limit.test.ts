import { describe, it, expect } from 'vitest';
import { checkRateLimit } from '@/lib/rate-limit';

describe('Rate Limiting', () => {
  it('should allow first request', () => {
    const ip = 'test-ip-1';
    expect(checkRateLimit(ip)).toBe(true);
  });

  it('should block requests after limit', () => {
    const ip = 'test-ip-2';
    
    for (let i = 0; i < 5; i++) {
      expect(checkRateLimit(ip)).toBe(true);
    }
    
    expect(checkRateLimit(ip)).toBe(false);
  });
});
