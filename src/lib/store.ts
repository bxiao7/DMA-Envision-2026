import "server-only";
import fs from "node:fs";
import path from "node:path";
import { customAlphabet } from "nanoid";
import type { LeadRecord, PlaybookRecord, ResponseRecord, ViewRecord } from "./types";

/**
 * Tiny JSON-file store (data/db.json). Never throws to callers:
 * if the disk write fails, data stays in memory for this session.
 */
interface DB {
  playbooks: PlaybookRecord[];
  views: ViewRecord[];
  leads: LeadRecord[];
  responses: ResponseRecord[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

const g = globalThis as unknown as { __envisionDb?: DB };

function load(): DB {
  if (g.__envisionDb) return g.__envisionDb;
  let db: DB = { playbooks: [], views: [], leads: [], responses: [] };
  try {
    if (fs.existsSync(DB_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
      db = {
        playbooks: Array.isArray(parsed.playbooks) ? parsed.playbooks : [],
        views: Array.isArray(parsed.views) ? parsed.views : [],
        leads: Array.isArray(parsed.leads) ? parsed.leads : [],
        responses: Array.isArray(parsed.responses) ? parsed.responses : [],
      };
    }
  } catch (err) {
    console.error("[store] could not read data file, starting fresh:", err);
  }
  g.__envisionDb = db;
  return db;
}

function save(db: DB) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = `${DB_FILE}.${process.pid}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
    fs.renameSync(tmp, DB_FILE);
  } catch (err) {
    console.error("[store] could not write data file (kept in memory):", err);
  }
}

export const newId = customAlphabet("abcdefghijkmnpqrstuvwxyz23456789", 8);

export function savePlaybook(rec: Omit<PlaybookRecord, "id" | "createdAt">): PlaybookRecord {
  const db = load();
  const full: PlaybookRecord = { ...rec, id: newId(), createdAt: new Date().toISOString() };
  db.playbooks.push(full);
  save(db);
  return full;
}

export function getPlaybook(id: string): PlaybookRecord | undefined {
  return load().playbooks.find((p) => p.id === id);
}

/** key = a playbook id, or "for:<slug>" for a personalized page. Caller validates the key. */
export function recordView(key: string) {
  const db = load();
  db.views.push({ playbookId: key, at: new Date().toISOString() });
  save(db);
}

export function playbookExists(id: string): boolean {
  return load().playbooks.some((p) => p.id === id);
}

export function saveResponse(rec: Omit<ResponseRecord, "id" | "createdAt">): ResponseRecord {
  const db = load();
  const full: ResponseRecord = { ...rec, id: newId(), createdAt: new Date().toISOString() };
  db.responses.push(full);
  save(db);
  return full;
}

export function getResponse(id: string): ResponseRecord | undefined {
  return load().responses.find((r) => r.id === id);
}

export function saveLead(lead: Omit<LeadRecord, "id" | "createdAt">): LeadRecord {
  const db = load();
  const full: LeadRecord = { ...lead, id: newId(), createdAt: new Date().toISOString() };
  db.leads.push(full);
  save(db);
  return full;
}

export function getAll(): DB {
  return load();
}
