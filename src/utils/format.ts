export function formatNaira(amount: number, showPlus = false): string {
  return `₦${amount.toLocaleString('en-NG')}${showPlus ? '+' : ''}`;
}
