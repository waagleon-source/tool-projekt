import { describe, it, expect } from 'vitest';
import { greet, formatPrice, slugify } from './utils.js';

describe('greet', () => {
  it('begrüßt mit Namen', () => {
    expect(greet('Justin')).toContain('Justin');
  });
});

describe('formatPrice', () => {
  it('zeigt Euro korrekt', () => {
    expect(formatPrice(1999)).toBe('19,99\u00A0€');
  });
});

describe('slugify', () => {
  it('wandelt Umlaute', () => {
    expect(slugify('Möhren Suppe')).toBe('moehren-suppe');
  });
});
