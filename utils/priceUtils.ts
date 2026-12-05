export function parsePrice(text: string): number {
  return parseFloat(text.replace(/[^0-9.]/g, ''));
}

export function sum(values: number[]): number {
  return Number(values.reduce((a, b) => a + b, 0).toFixed(2));
}

export function isSorted(values: number[], order: 'asc' | 'desc'): boolean {
  const expected = [...values].sort((a, b) => (order === 'asc' ? a - b : b - a));
  return JSON.stringify(values) === JSON.stringify(expected);
}