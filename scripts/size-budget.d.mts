export interface Budget {
  jsErrorKB: number;
  jsWarnKB: number;
  htmlErrorKB: number;
}

export interface PageSize {
  page: string;
  tagsKB: number;
  totalKB: number;
  htmlKB: number;
  files: string[];
}

export type Status = 'ok' | 'warning' | 'over budget';

export const BUDGET: Budget;
export function measure(outDir: string): { pages: PageSize[]; orphans: string[] };
export function status(page: PageSize, budget?: Budget): Status;
