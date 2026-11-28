/**
 * ─────────────────────────────────────────────────────────────
 *  SAMPLE ROWS FOR THE /admin DASHBOARD
 *  Optional fictional rows for a populated demo table (currently none).
 *  They are never written to the data file.
 *  Set SHOW_SEED_ROWS to false to hide them.
 * ─────────────────────────────────────────────────────────────
 */

export const SHOW_SEED_ROWS = false;

export interface SeedRow {
  company: string;
  website: string;
  /** How many days ago the playbook was sent. */
  sentDaysAgo: number;
  views: number;
  sprintRequested: boolean;
  /** What they told us they're after on their page (leave empty if they didn't answer). */
  need?: string;
}

export const seedRows: SeedRow[] = [
  // Add fictional rows here only if you want a populated demo table.
];
