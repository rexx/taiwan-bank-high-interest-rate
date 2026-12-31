import { describe, expect, it } from 'vitest';
import { allocate, getRateData, sortBanks, type BankSelection } from './allocate';
import { BANKS } from '../data/banks';
import type { BankData, BankRateInfo } from '../types';

const rate = (r: number, numericQuota: number): BankRateInfo => ({
  rate: r,
  display: `${r}%`,
  quota: '',
  numericQuota,
  transfers: '',
  notes: '',
});

const bank = (partial: Partial<BankData> & Pick<BankData, 'id' | 'code'>): BankData => ({
  name: partial.id,
  newCustomer: rate(1, 100_000),
  oldCustomer: rate(1, 100_000),
  ...partial,
});

const selection = (partial: Partial<BankSelection> = {}): BankSelection => ({
  ownedBankCodes: new Set(),
  consideringBankCodes: new Set(),
  taskNotMetBankCodes: new Set(),
  ...partial,
});

describe('sortBanks', () => {
  it('puts active banks first, then sorts by rate descending', () => {
    const banks = [
      bank({ id: 'a', code: '001', oldCustomer: rate(3, 100_000) }),
      bank({ id: 'b', code: '002', oldCustomer: rate(1, 100_000) }),
      bank({ id: 'c', code: '003', oldCustomer: rate(2, 100_000) }),
    ];
    const sel = selection({ ownedBankCodes: new Set(['002', '003']) });
    expect(sortBanks(banks, sel).map((b) => b.id)).toEqual(['c', 'b', 'a']);
  });

  it('lets another bank land between two tiers of the same bank', () => {
    const banks = [
      bank({ id: 'x-tier1', code: '048', oldCustomer: rate(2.1, 100_000) }),
      bank({ id: 'x-tier2', code: '048', oldCustomer: rate(1.5, 800_000) }),
      bank({ id: 'y', code: '004', oldCustomer: rate(2.0, 100_000) }),
    ];
    const sel = selection({ ownedBankCodes: new Set(['048', '004']) });
    expect(sortBanks(banks, sel).map((b) => b.id)).toEqual(['x-tier1', 'y', 'x-tier2']);
  });
});

describe('allocate', () => {
  it('fills quotas greedily in rate order and reports the remainder', () => {
    const banks = [
      bank({ id: 'a', code: '001', oldCustomer: rate(3, 100_000) }),
      bank({ id: 'b', code: '002', oldCustomer: rate(2, 100_000) }),
    ];
    const sel = selection({ ownedBankCodes: new Set(['001', '002']) });
    const out = allocate(sortBanks(banks, sel), 150_000, sel);
    expect(out.result).toEqual({ a: 100_000, b: 50_000 });
    expect(out.totalInterest).toBe(100_000 * 0.03 + 50_000 * 0.02);
    expect(out.remaining).toBe(0);
  });

  it('skips inactive banks and leaves cash unallocated past every quota', () => {
    const banks = [
      bank({ id: 'a', code: '001', oldCustomer: rate(3, 100_000) }),
      bank({ id: 'b', code: '002', oldCustomer: rate(2, 100_000) }),
    ];
    const sel = selection({ ownedBankCodes: new Set(['001']) });
    const out = allocate(sortBanks(banks, sel), 500_000, sel);
    expect(out.result).toEqual({ a: 100_000, b: 0 });
    expect(out.remaining).toBe(400_000);
  });

  it('treats Infinity quota as eating everything left and 0 as opting out', () => {
    const banks = [
      bank({ id: 'a', code: '001', oldCustomer: rate(3, 0) }),
      bank({ id: 'b', code: '002', oldCustomer: rate(2, Infinity) }),
    ];
    const sel = selection({ ownedBankCodes: new Set(['001', '002']) });
    const out = allocate(sortBanks(banks, sel), 500_000, sel);
    expect(out.result).toEqual({ a: 0, b: 500_000 });
    expect(out.remaining).toBe(0);
  });

  it('uses new-customer rates for considering banks', () => {
    const banks = [
      bank({ id: 'a', code: '001', newCustomer: rate(10, 150_000), oldCustomer: rate(3, 400_000) }),
    ];
    const sel = selection({ consideringBankCodes: new Set(['001']) });
    const out = allocate(sortBanks(banks, sel), 200_000, sel);
    expect(out.result).toEqual({ a: 150_000 });
    expect(out.totalInterest).toBe(15_000);
  });
});

describe('getRateData task fallback', () => {
  const withTask = bank({
    id: 'a',
    code: '001',
    newCustomer: rate(3, 150_000),
    newCustomerTaskNotMet: rate(2.1, 150_000),
    oldCustomer: rate(2.8, 150_000),
    oldCustomerTaskNotMet: rate(1.9, 150_000),
  });

  it('applies the fallback matching the customer side', () => {
    const owned = selection({
      ownedBankCodes: new Set(['001']),
      taskNotMetBankCodes: new Set(['001']),
    });
    expect(getRateData(withTask, true, owned).rate).toBe(1.9);
    const considering = selection({
      consideringBankCodes: new Set(['001']),
      taskNotMetBankCodes: new Set(['001']),
    });
    expect(getRateData(withTask, false, considering).rate).toBe(2.1);
  });

  it('ignores a stale task flag on a deselected bank', () => {
    const sel = selection({ taskNotMetBankCodes: new Set(['001']) });
    expect(getRateData(withTask, true, sel).rate).toBe(2.8);
    expect(getRateData(withTask, false, sel).rate).toBe(3);
  });
});

describe('BANKS data integrity', () => {
  it('has unique row ids', () => {
    expect(new Set(BANKS.map((b) => b.id)).size).toBe(BANKS.length);
  });

  it('has non-negative rates and quotas on every side', () => {
    for (const b of BANKS) {
      for (const side of [b.newCustomer, b.oldCustomer, b.newCustomerTaskNotMet, b.oldCustomerTaskNotMet]) {
        if (!side) continue;
        expect(side.rate, b.id).toBeGreaterThanOrEqual(0);
        expect(side.numericQuota, b.id).toBeGreaterThanOrEqual(0);
      }
    }
  });
});
