import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";

const archive = resolve("WARZONE-FPV-UNDER-25MB.zip");
const output = resolve("dist");
if (!existsSync(archive)) throw new Error("Game archive missing.");
mkdirSync(output, { recursive: true });
// Preserve the maintained Frontline-only launcher; the legacy archive contains an older launcher.
const launcherPath = resolve(output, "index.html");
const launcherHtml = readFileSync(launcherPath, "utf8");
execFileSync("unzip", ["-oq", archive, "-d", output], { stdio: "inherit" });
writeFileSync(launcherPath, launcherHtml, "utf8");

let changed = 0;
function patchHtml(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) patchHtml(file);
    else if (entry.isFile() && entry.name.endsWith(".html")) {
      let html = readFileSync(file, "utf8");
      const before = html;
      html = html.replace(/const LANG_PREF=\(\(\)=>\{try\{const s=JSON\.parse\(localStorage\.getItem\('dc_settings'\)\|\|'null'\);if\(s&&\(s\.lang==='en'\|\|s\.lang==='fr'\)\)return s\.lang;\}catch\(e\)\{\}\s*return'auto';\}\)\(\);/g, "const LANG_PREF='en';");
      html = html.replaceAll("Tournez votre appareil", "Rotate your device");
      html = html.replaceAll("Le jeu se joue en mode paysage.", "The game is played in landscape mode.");
      // Apply requested faction roster in the archived Team Deathmatch build.
      if (/team[-_ ]?deathmatch|teamdeathmatch/i.test(file) || (html.includes("Volkov") && html.includes("Soldier"))) {
        const names = [
          ["Soldier", "Arjun"], ["Dubois", "Kabir"], ["Keller", "Vikram"],
          ["Marchetti", "Aditya"], ["Okafor", "Rohan"], ["Novak", "Dev"],
          ["Volkov", "Hamza"], ["Rahim", "Bilal"], ["Karimov", "Wei"],
          ["Drago", "Zhang"], ["Sokol", "Chen"], ["Petrenko", "Ahmed"]
        ];
        for (const [from, to] of names) html = html.replaceAll(from, to);
        html = html.replaceAll("BLUE&nbsp;vs&nbsp;RED", "ALPHA&nbsp;vs&nbsp;BRAVO");
        html = html.replaceAll("Blue Squad", "Alpha Squad").replaceAll("Red Squad", "Bravo Squad");
      }
      // Strip publisher overlays from gameplay pages: never cover HUD or touch controls.
      html = html.replace(/<div id="studioMark"[\s\S]*?<\/div>\s*/gi, "");
      html = html.replace(/<style id="calibrex-release-brand">[\s\S]*?<\/style>\s*/gi, "");

      // Refresh CSP hashes after changing inline JavaScript; otherwise Safari blocks startup.
      const inlineHashes = [];
      html = html.replace(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi, (tag, attrs, body) => {
        if (/application\/(?:ld\+json|json)/i.test(attrs)) return tag;
        if (attrs && !/javascript|module/i.test(attrs) && /\btype=/i.test(attrs)) return tag;
        inlineHashes.push("'sha256-" + createHash("sha256").update(body, "utf8").digest("base64") + "'");
        return tag;
      });
      if (inlineHashes.length) {
        html = html.replace(/(Content-Security-Policy" content=")([^"]*)(")/i, (match, start, policy, end) => {
          const directives = policy.split(";").map(part => {
            if (!/^\s*script-src\s/i.test(part)) return part;
            const sources = part.trim().split(/\s+/).filter(source => !/^'sha256-[^']+'$/.test(source));
            return sources.concat(inlineHashes).join(" ");
          });
          return start + directives.join(";") + end;
        });
      }
      if (html !== before) {
        writeFileSync(file, html, "utf8");
        changed++;
      }
    }
  }
}
patchHtml(output);
if (!existsSync(resolve(output, "warzone-fpv.html"))) throw new Error("Game entry point missing after extraction.");
console.log("WARZONE FPV English patch applied to " + changed + " HTML file(s).");
