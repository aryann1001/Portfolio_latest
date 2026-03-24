/**
 * Windows often leaves `.next/trace` locked (Defender, OneDrive, crashed dev server).
 * Removing it before `next dev` avoids EPERM when Next tries to open the file.
 */
const fs = require("fs");
const path = require("path");

const tracePath = path.join(process.cwd(), ".next", "trace");

if (!fs.existsSync(tracePath)) {
  process.exit(0);
}

try {
  fs.rmSync(tracePath, { force: true, maxRetries: 6, retryDelay: 150 });
} catch (err) {
  console.warn(
    "\n[portfolio] Could not remove .next/trace — stop all `next dev` / Node processes, then run:\n" +
      "  npm run clean\n" +
      "Then try again. If it persists, exclude the project folder from real-time antivirus scan.\n" +
      `  (${err.message})\n`
  );
}
