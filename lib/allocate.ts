import type { BankData, BankRateInfo } from '../types';

export interface BankSelection {
  ownedBankCodes: ReadonlySet<string>;
  consideringBankCodes: ReadonlySet<string>;
  taskNotMetBankCodes: ReadonlySet<string>;
}

export const isBankActive = (selection: BankSelection, code: string): boolean =>
  selection.ownedBankCodes.has(code) || selection.consideringBankCodes.has(code);

// The task toggle applies to both customer types; each side supplies its own
// fallback, and a bank only shows the toggle when its side defines one.
export const getTaskNotMetData = (
  bank: BankData,
  isOwned: boolean,
): BankRateInfo | undefined =>
  isOwned ? bank.oldCustomerTaskNotMet : bank.newCustomerTaskNotMet;

export const getRateData = (
  bank: BankData,
  isOwned: boolean,
  selection: BankSelection,
): BankRateInfo => {
  const met = isOwned ? bank.oldCustomer : bank.newCustomer;
  const notMet = getTaskNotMetData(bank, isOwned);
  // Only an active bank can carry a task state, so a stale flag on a
  // deselected bank never leaks into its displayed rate.
  return isBankActive(selection, bank.code) &&
    selection.taskNotMetBankCodes.has(bank.code) &&
    notMet
    ? notMet
    : met;
};

// Active banks first, then by rate high to low. Tier rows of one bank sort
// independently, so another bank can land between two tiers of the same bank.
export const sortBanks = (banks: BankData[], selection: BankSelection): BankData[] =>
  [...banks].sort((a, b) => {
    const aPriority = isBankActive(selection, a.code) ? 1 : 0;
    const bPriority = isBankActive(selection, b.code) ? 1 : 0;
    if (aPriority !== bPriority) return bPriority - aPriority;
    const aRate = getRateData(a, selection.ownedBankCodes.has(a.code), selection).rate;
    const bRate = getRateData(b, selection.ownedBankCodes.has(b.code), selection).rate;
    return bRate - aRate;
  });

export interface Allocation {
  result: Record<string, number>;
  totalInterest: number;
  remaining: number;
}

// Greedy allocation: walk the sorted rows, each eats
// min(remaining, numericQuota) at its rate. Inactive rows and rows past
// the cash get 0. A numericQuota of Infinity eats everything left; 0 is
// how a bank with no benefit on that side opts out.
export const allocate = (
  sortedBanks: BankData[],
  totalCash: number,
  selection: BankSelection,
): Allocation => {
  let remaining = totalCash;
  const result: Record<string, number> = {};
  let totalInterest = 0;

  for (const bank of sortedBanks) {
    if (!isBankActive(selection, bank.code) || remaining <= 0) {
      result[bank.id] = 0;
      continue;
    }
    const data = getRateData(bank, selection.ownedBankCodes.has(bank.code), selection);
    const deposit = Math.min(remaining, data.numericQuota);
    result[bank.id] = deposit;
    totalInterest += deposit * (data.rate / 100);
    remaining -= deposit;
  }

  return { result, totalInterest, remaining };
};
