import { describe, expect, it } from 'vitest';
import { BANKS } from './banks';
import type { BankData, BankRateInfo } from '../types';

// These tests guard the hand-edited data in banks.ts. They encode the
// conventions in data/README.md so a bad rate update fails CI instead of
// silently shipping wrong allocations.

const SIDES = [
  'newCustomer',
  'newCustomerTaskNotMet',
  'oldCustomer',
  'oldCustomerTaskNotMet',
] as const;

const sidesOf = (bank: BankData): Array<[string, BankRateInfo]> =>
  SIDES.flatMap((side) => (bank[side] ? [[side, bank[side]] as [string, BankRateInfo]] : []));

// The quota text is what the user reads; numericQuota is what the
// allocator eats. They must describe the same amount:
//   '15萬'    -> 150000
//   '10~30萬' -> 300000 (the cap; the range is the campaign's band)
//   '不限' / '無上限' -> Infinity
//   '—'       -> 0 (no benefit on this side)
const quotaFromText = (quota: string): number | null => {
  if (quota === '—') return 0;
  if (quota === '不限' || quota === '無上限') return Infinity;
  const range = quota.match(/^(\d+(?:\.\d+)?)~(\d+(?:\.\d+)?)萬$/);
  if (range) return Number(range[2]) * 10_000;
  const plain = quota.match(/^(\d+(?:\.\d+)?)萬$/);
  if (plain) return Number(plain[1]) * 10_000;
  return null;
};

describe('BANKS data integrity', () => {
  it('has unique row ids in the documented shape', () => {
    expect(new Set(BANKS.map((b) => b.id)).size).toBe(BANKS.length);
    for (const bank of BANKS) {
      expect(bank.code, bank.id).toMatch(/^\d{3}$/);
      expect(
        bank.id === bank.code || new RegExp(`^${bank.code}-tier\\d+$`).test(bank.id),
        bank.id,
      ).toBe(true);
      expect(bank.name.length, bank.id).toBeGreaterThan(0);
    }
  });

  it('keeps display text in sync with the numeric rate', () => {
    for (const bank of BANKS) {
      for (const [side, info] of sidesOf(bank)) {
        const label = `${bank.id} ${side}`;
        expect(info.rate, label).toBeGreaterThanOrEqual(0);
        if (info.rate === 0) {
          expect(info.display, label).toBe('無優惠');
          expect(info.numericQuota, label).toBe(0);
        } else {
          expect(info.display, label).toBe(`${info.rate.toFixed(3)}%`);
        }
      }
    }
  });

  it('keeps quota text in sync with numericQuota', () => {
    for (const bank of BANKS) {
      for (const [side, info] of sidesOf(bank)) {
        const label = `${bank.id} ${side}`;
        const parsed = quotaFromText(info.quota);
        expect(parsed, `${label} quota text "${info.quota}" is not a known shape`).not.toBeNull();
        expect(info.numericQuota, label).toBe(parsed);
      }
    }
  });

  it('only uses Infinity where the campaign is truly uncapped', () => {
    // An Infinity row eats all remaining cash, so adding one must be a
    // deliberate edit to this list, not a data-entry slip.
    const uncapped = BANKS.flatMap((bank) =>
      sidesOf(bank)
        .filter(([, info]) => info.numericQuota === Infinity)
        .map(([side]) => `${bank.id} ${side}`),
    );
    expect(uncapped.sort()).toEqual([
      '012 oldCustomer',
      '052 oldCustomer',
      '805 oldCustomer',
      '823 newCustomer',
      '826 oldCustomer',
    ]);
  });

  it('keeps task-not-met fallbacks no better than meeting the task', () => {
    for (const bank of BANKS) {
      for (const side of ['newCustomer', 'oldCustomer'] as const) {
        const notMet = bank[`${side}TaskNotMet`];
        if (!notMet) continue;
        const met = bank[side];
        const label = `${bank.id} ${side}TaskNotMet`;
        expect(notMet.rate, label).toBeLessThanOrEqual(met.rate);
        expect(notMet.numericQuota, label).toBeLessThanOrEqual(met.numericQuota);
      }
    }
  });

  it('splits tier rows into contiguous bands whose widths are the quotas', () => {
    const byCode = new Map<string, BankData[]>();
    for (const bank of BANKS) {
      byCode.set(bank.code, [...(byCode.get(bank.code) ?? []), bank]);
    }
    for (const [code, rows] of byCode) {
      if (rows.length === 1) continue;
      // Tier rows: ids are <code>-tier1..N and each name carries its band,
      // e.g. '王道 O-Bank (10~20萬)'. Bands must start at 0, be contiguous,
      // and each row's numericQuota is the band width, not the cap.
      let expectedStart = 0;
      rows.forEach((row, i) => {
        expect(row.id).toBe(`${code}-tier${i + 1}`);
        const band = row.name.match(/\((\d+(?:\.\d+)?)~(\d+(?:\.\d+)?)萬\)/);
        expect(band, `${row.id} name "${row.name}" carries no band`).not.toBeNull();
        const [start, end] = [Number(band![1]) * 10_000, Number(band![2]) * 10_000];
        expect(start, row.id).toBe(expectedStart);
        expect(end, row.id).toBeGreaterThan(start);
        for (const [side, info] of sidesOf(row)) {
          expect(info.numericQuota, `${row.id} ${side}`).toBe(end - start);
        }
        expectedStart = end;
      });
    }
  });
});
