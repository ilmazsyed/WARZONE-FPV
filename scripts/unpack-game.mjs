import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const archive = resolve("WARZONE-FPV-UNDER-25MB.zip");
const output = resolve("dist");

if (!existsSync(archive)) {
  throw new Error("WARZONE-FPV-UNDER-25MB.zip is missing from the repository root.");
}

mkdirSync(output, { recursive: true });
execFileSync("unzip", ["-oq", archive, "-d", output], { stdio: "inherit" });
console.log("WARZONE FPV game and bundled assets unpacked into dist/.");
