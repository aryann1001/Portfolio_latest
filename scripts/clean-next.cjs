/**
 * Deletes the `.next` folder so the next build/dev run starts fresh.
 * Stop `npm run dev` before running this script.
 */
const fs = require("fs");
const path = require("path");

const nextDir = path.join(process.cwd(), ".next");

if (!fs.existsSync(nextDir)) {
  console.log("[portfolio] No .next folder to remove.");
  process.exit(0);
}

try {
  fs.rmSync(nextDir, { recursive: true, force: true, maxRetries: 8, retryDelay: 200 });
  console.log("[portfolio] Removed .next");
} catch (err) {
  console.error("[portfolio] Failed to remove .next — close dev servers and editors using the folder.");
  console.error(err.message);
  process.exit(1);
}
