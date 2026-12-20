// 65000 -> "65 000 UZS"
export function formatUZS(price: number): string {
  const digits = Math.round(price).toString();
  const withSpaces = digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return withSpaces + " UZS";
}
