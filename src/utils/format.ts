export function formatBDT(amount: number): string {
  return `৳${Number(amount || 0).toLocaleString("bn-BD")}`;
}
