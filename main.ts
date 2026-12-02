import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line the GPS says out loud at the moment it gives up on you.
const line =
  "In 200 metres, turn left. Actually, don't bother — you've ignored the last six, so from here on I'm just along for the ride.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
