import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const archive = resolve("WARZONE-FPV-UNDER-25MB.zip");
const output = resolve("dist");

if (!existsSync(archive)) {
  throw new Error("WARZONE-FPV-UNDER-25MB.zip is missing from the repository root.");
}

mkdirSync(output, { recursive: true });
execFileSync("unzip", ["-oq", archive, "-d", output], { stdio: "inherit" });

// WARZONE FPV ships with French as its source language. Force its complete
// built-in English translation for this English-language release.
const gamePath = resolve(output, "warzone-fpv.html");
if (!existsSync(gamePath)) throw new Error("Extracted warzone-fpv.html is missing.");
let html = readFileSync(gamePath, "utf8");
const languageBlock = /const LANG_PREF=\(\(\)=>\{try\{const s=JSON\.parse\(localStorage\.getItem\('dc_settings'\)\|\|'null'\);if\(s&&\(s\.lang==='en'\|\|s\.lang==='fr'\)\)return s\.lang;\}catch\(e\)\{\}\s*return'auto';\}\)\(\);/;
if (!languageBlock.test(html)) throw new Error("Could not locate the game's language preference block; refusing to publish a partially translated build.");
html = html.replace(languageBlock, "const LANG_PREF='en';");
writeFileSync(gamePath, html, "utf8");
console.log("WARZONE FPV extracted and English language forced.");
