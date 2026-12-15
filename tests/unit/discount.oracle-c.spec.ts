import { describe, it, expect } from 'vitest';
import { calcDiscountRate, Tier } from '../../src/discount';

describe('Крок 1–2 — Запит В (за таблицею меж + посилений після 5 ручних мутацій)', () => {
  const cases: Array<{
    id: string;
    tier: Tier;
    subtotal: number;
    promo?: number;
    expected: number;
  }> = [
    { id: 'TC-01: basic без бонусу', tier: 'basic', subtotal: 1000, promo: 0, expected: 0 },
    { id: 'TC-02: silver без бонусу', tier: 'silver', subtotal: 1000, promo: 0, expected: 0.05 },
    { id: 'TC-03: gold без бонусу', tier: 'gold', subtotal: 1000, promo: 0, expected: 0.1 },
    { id: 'TC-04: межа subtotal = 1999 (бонус не діє)', tier: 'basic', subtotal: 1999, promo: 0, expected: 0 },
    { id: 'TC-05: межа subtotal = 2000 включно (+0.05)', tier: 'basic', subtotal: 2000, promo: 0, expected: 0.05 },
    { id: 'TC-06: межа subtotal = 2001 (+0.05)', tier: 'basic', subtotal: 2001, promo: 0, expected: 0.05 },
    { id: 'TC-07: додавання promo нижче стелі (0.24)', tier: 'gold', subtotal: 2000, promo: 0.09, expected: 0.24 },
    { id: 'TC-08: точна стеля знижки 0.25', tier: 'gold', subtotal: 2000, promo: 0.1, expected: 0.25 },
    { id: 'TC-09: перевищення стелі (0.30 -> обрізається до 0.25)', tier: 'gold', subtotal: 2000, promo: 0.15, expected: 0.25 },
    { id: 'TC-10: promo за замовчуванням = 0', tier: 'silver', subtotal: 2000, expected: 0.1 },
  ];

  for (const tc of cases) {
    it(tc.id, () => {
      const actual =
        tc.promo === undefined
          ? calcDiscountRate(tc.tier, tc.subtotal)
          : calcDiscountRate(tc.tier, tc.subtotal, tc.promo);
      expect(actual).toBeCloseTo(tc.expected, 5);
    });
  }

  it('TC-11: від’ємний promo викидає помилку INVALID_PROMO', () => {
    expect(() => calcDiscountRate('basic', 1000, -0.01)).toThrow('INVALID_PROMO');
  });
});
