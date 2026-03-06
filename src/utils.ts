/**
 * Utility functions
 */

export function formatDate(date: Date): string {
  return date.toISOString();
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// TODO: remove this later
export function debugLog(msg: any) {
  console.log(msg);
}
