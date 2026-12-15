import { describe, it, expect } from 'vitest';
import { calcDiscountRate } from '../../src/discount';

describe('Крок 1 — Запит А (без специфікації, проблема оракула)', () => {
  it('returns 0 for basic tier under 2000 without promo', () => {
    expect(calcDiscountRate('basic', 1000)).toBe(0);
  });

  it('returns 0.05 for silver tier under 2000', () => {
    expect(calcDiscountRate('silver', 1500)).toBe(0.05);
  });

  it('returns 0.1 for gold tier under 2000', () => {
    expect(calcDiscountRate('gold', 1500)).toBe(0.1);
  });

  it('does not add bonus at subtotal equal to 2000', () => {
    // Помилка оракула: асистент підглянув у `if (subtotal > 2000)` і закріпив баг як очікування!
    expect(calcDiscountRate('basic', 2000)).toBe(0);
  });

  it('adds 0.05 bonus when subtotal is over 2000', () => {
    expect(calcDiscountRate('basic', 2001)).toBe(0.05);
  });

  it('adds promo discount to tier rate', () => {
    expect(calcDiscountRate('silver', 1000, 0.05)).toBeCloseTo(0.1);
  });

  it('caps total discount rate at 0.25', () => {
    expect(calcDiscountRate('gold', 3000, 0.2)).toBe(0.25);
  });

  it('throws INVALID_PROMO when promo is negative', () => {
    expect(() => calcDiscountRate('basic', 1000, -0.01)).toThrow('INVALID_PROMO');
  });
});
