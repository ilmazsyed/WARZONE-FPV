import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";

const archive = resolve("WARZONE-FPV-UNDER-25MB.zip");
const output = resolve("dist");
if (!existsSync(archive)) throw new Error("Game archive missing.");
mkdirSync(output, { recursive: true });
execFileSync("unzip", ["-oq", archive, "-d", output], { stdio: "inherit" });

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
