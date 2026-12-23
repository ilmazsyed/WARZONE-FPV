import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const archive = resolve("WARZONE-FPV-UNDER-25MB.zip");
const output = resolve("dist");
if (!existsSync(archive)) throw new Error("Game archive missing.");
mkdirSync(output, { recursive: true });
execFileSync("unzip", ["-oq", archive, "-d", output], { stdio: "inherit" });

const gamePath = resolve(output, "warzone-fpv.html");
if (!existsSync(gamePath)) throw new Error("Extracted game entry point is missing.");
let html = readFileSync(gamePath, "utf8");

// Force English even on devices whose saved preference is French.
const pref = /const LANG_PREF=\(\(\)=>\{try\{const s=JSON\.parse\(localStorage\.getItem\('dc_settings'\)\|\|'null'\);if\(s&&\(s\.lang==='en'\|\|s\.lang==='fr'\)\)return s\.lang;\}catch\(e\)\{\}\s*return'auto';\}\)\(\);/;
if (!pref.test(html)) throw new Error("Language preference code not found; refusing to publish.");
html = html.replace(pref, "const LANG_PREF='en';");

// The mobile portrait warning is hard-coded outside the game's I18N table.
html = html.replace("Tournez votre appareil", "Rotate your device");
html = html.replace("Le jeu se joue en mode paysage.", "The game is played in landscape mode.");
if (html.includes("Tournez votre appareil") || html.includes("Le jeu se joue en mode paysage.")) {
  throw new Error("French portrait warning remains in the release.");
}
writeFileSync(gamePath, html, "utf8");
console.log("WARZONE FPV release patched: English forced and portrait warning translated.");
