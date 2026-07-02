import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { toast } from 'react-toastify';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const dateTimeFormat = (date: string) => {
  const currentTime = new Date(date);

  const formattedTime = currentTime.toLocaleDateString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    month: '2-digit',
    year: '2-digit',
    day: '2-digit',
    hour12: true,
  });
  return formattedTime;
};

export function formatTimestamp(timestamp: any) {
  // Auto-detect if timestamp is in seconds (10 digits)
  if (String(timestamp).length === 10) {
    timestamp *= 1000; // Convert to milliseconds
  }

  const date = new Date(timestamp);

  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}
export function formatNumber(value: number, decimalPlaces: number = 4): string {
  return value % 1 === 0
    ? value.toString()
    : value.toFixed(decimalPlaces).replace(/\.?0+$/, '');
}

export const hasSufficientBalance = (
  userBalance: string | number,
  requiredAmount: number,
  symbol: string,
): boolean => {
  const numericBalance = parseFloat(userBalance as string);

  if (isNaN(numericBalance) || numericBalance < requiredAmount) {
    toast.error(`Insufficient ${symbol} balance.`);
    return false;
  }

  return true;
};

export const formatDisplayAmount = (amount: string | number): string => {
  const num = parseFloat(amount as string);

  // If the number is 0 or too close to 0, return empty
  if (isNaN(num) || num < 0.000001) return '';

  // Otherwise, show up to 6 decimals and trim trailing zeroes
  return num.toFixed(6).replace(/\.?0+$/, '');
};

export const toFixedString = (num: number, decimals: number = 18): string => {
  return Number(num)
    .toFixed(decimals)
    .replace(/\.?0+$/, '');
};
