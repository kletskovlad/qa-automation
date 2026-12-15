import { describe, it, expect } from 'vitest';
import { calcDiscountRate } from '../../src/discount';

describe('Крок 1 — Запит Б (зі специфікацією, без попередньої таблиці)', () => {
  it('applies base tier rates for basic, silver, gold', () => {
    expect(calcDiscountRate('basic', 500)).toBe(0);
    expect(calcDiscountRate('silver', 500)).toBe(0.05);
    expect(calcDiscountRate('gold', 500)).toBe(0.1);
  });

  it('adds +0.05 starting from subtotal 2000 inclusive', () => {
    expect(calcDiscountRate('basic', 1999)).toBe(0);
    expect(calcDiscountRate('basic', 2000)).toBe(0.05);
    expect(calcDiscountRate('basic', 2500)).toBe(0.05);
  });

  it('adds promo code discount to calculated rate', () => {
    expect(calcDiscountRate('gold', 1000, 0.05)).toBeCloseTo(0.15);
  });

  it('caps maximum discount at 0.25', () => {
    expect(calcDiscountRate('gold', 2500, 0.15)).toBe(0.25);
  });

  it('throws INVALID_PROMO on negative promo', () => {
    expect(() => calcDiscountRate('silver', 1000, -0.05)).toThrow('INVALID_PROMO');
  });
});
