import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

const __dirname = path.join(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "..", "data");
const DATA_FILE = path.join(DATA_DIR, "data.json");

const nullData = { bookings: [], accounts: [] };

export function load() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch (error) {
    return structuredClone(nullData);
  }
}
export const db = load();

export function saveToDatabase() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tempData = DATA_FILE + ".tmp";
  fs.writeFileSync(tempData, JSON.stringify(db, null, 2));
  fs.renameSync(tempData, DATA_FILE);
}
