export const formattedNumberString = (value: number, decimal?: number) =>
  Number(Number(value).toFixed(decimal)).toLocaleString();

export const formattedNumberValue = (value: number, decimal?: number) => {
  const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimal || 0,
  });

  return Number(formatter.format(value));
};
