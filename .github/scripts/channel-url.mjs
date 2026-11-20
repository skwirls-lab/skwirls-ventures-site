// Prints the preview URL from `firebase hosting:channel:deploy --json` output.
// Tolerates log lines before the JSON, in case anything else writes to stdout.
import { readFileSync } from "node:fs";

const output = readFileSync(process.argv[2], "utf8");
const start = output.search(/^\{/m);
if (start === -1) {
  console.error("No JSON found in Firebase CLI output:\n" + output);
  process.exit(1);
}
const result = JSON.parse(output.slice(start));
if (result.status !== "success") {
  console.error("Preview deploy failed:\n" + JSON.stringify(result, null, 2));
  process.exit(1);
}
const url = Object.values(result.result ?? {})[0]?.url;
if (!url) {
  console.error("No preview URL in Firebase CLI output:\n" + JSON.stringify(result, null, 2));
  process.exit(1);
}
console.log(url);
