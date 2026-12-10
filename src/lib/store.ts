import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import type { Enquiry, EnquiryStatus } from "./types";

/**
 * Minimal file-backed store (JSON). Works on a VPS, Docker volume or local
 * machine. On serverless hosts (e.g. Vercel) the filesystem is ephemeral —
 * swap these four functions for a database (Postgres, MongoDB, Supabase…).
 */
const FILE = path.join(process.env.DATA_DIR ?? path.join(process.cwd(), ".data"), "enquiries.json");

let queue: Promise<unknown> = Promise.resolve();
function locked<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

async function readAll(): Promise<Enquiry[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Enquiry[];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw e;
  }
}

async function writeAll(list: Enquiry[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  const tmp = `${FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(list, null, 2), "utf8");
  await fs.rename(tmp, FILE);
}

export type NewEnquiry = Pick<Enquiry, "fullName" | "company" | "phone" | "email" | "mineral" | "quantity" | "message">;

export function createEnquiry(input: NewEnquiry): Promise<Enquiry> {
  return locked(async () => {
    const now = new Date().toISOString();
    const item: Enquiry = { ...input, id: randomUUID(), createdAt: now, updatedAt: now, status: "New", notes: [] };
    const list = await readAll();
    list.unshift(item);
    await writeAll(list);
    return item;
  });
}

export async function listEnquiries(): Promise<Enquiry[]> {
  return readAll();
}

export function updateEnquiry(id: string, patch: { status?: EnquiryStatus; note?: string }): Promise<Enquiry | null> {
  return locked(async () => {
    const list = await readAll();
    const item = list.find((e) => e.id === id);
    if (!item) return null;
    if (patch.status) item.status = patch.status;
    if (patch.note) item.notes.push({ at: new Date().toISOString(), text: patch.note });
    item.updatedAt = new Date().toISOString();
    await writeAll(list);
    return item;
  });
}
