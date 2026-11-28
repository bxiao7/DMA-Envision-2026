/**
 * ─────────────────────────────────────────────────────────────
 *  SAMPLE ROWS FOR THE /admin DASHBOARD
 *  These are fictional companies so the dashboard looks populated
 *  during a demo. They are never written to the data file.
 *  Set SHOW_SEED_ROWS to false to hide them.
 * ─────────────────────────────────────────────────────────────
 */

export const SHOW_SEED_ROWS = true;

export interface SeedRow {
  company: string;
  website: string;
  /** How many days ago the playbook was sent. */
  sentDaysAgo: number;
  views: number;
  sprintRequested: boolean;
}

export const seedRows: SeedRow[] = [
  { company: "Harbor & Pine Coffee", website: "harborandpine.example", sentDaysAgo: 1, views: 4, sprintRequested: true },
  { company: "Solstice Skincare", website: "solsticeskin.example", sentDaysAgo: 2, views: 3, sprintRequested: false },
  { company: "Atlas Mobility", website: "atlasmobility.example", sentDaysAgo: 2, views: 0, sprintRequested: false },
  { company: "Cedarline Foods", website: "cedarlinefoods.example", sentDaysAgo: 3, views: 1, sprintRequested: false },
  { company: "Brightwave Telecom", website: "brightwave.example", sentDaysAgo: 4, views: 6, sprintRequested: true },
  { company: "Fernway Pet Co.", website: "fernwaypet.example", sentDaysAgo: 5, views: 0, sprintRequested: false },
  { company: "Ironleaf Fitness", website: "ironleaf.example", sentDaysAgo: 6, views: 2, sprintRequested: false },
  { company: "Bluecrest Hotels", website: "bluecrest.example", sentDaysAgo: 7, views: 1, sprintRequested: false },
  { company: "Quarry Beverage", website: "quarrybev.example", sentDaysAgo: 8, views: 0, sprintRequested: false },
  { company: "Lumen Home", website: "lumenhome.example", sentDaysAgo: 9, views: 5, sprintRequested: false },
  { company: "Kettle & Crumb Bakery", website: "kettleandcrumb.example", sentDaysAgo: 11, views: 0, sprintRequested: false },
  { company: "Tidewater Outdoor", website: "tidewater.example", sentDaysAgo: 12, views: 2, sprintRequested: true },
];
