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
      // WARZONE release polish: faction roster, remove template account/footer clutter,
      // and add restrained publisher marks only on the affected menu pages.
      const roster = [
        ["Soldier", "Arjun"], ["Dubois", "Kabir"], ["Keller", "Vikram"],
        ["Marchetti", "Aditya"], ["Okafor", "Rohan"], ["Novak", "Dev"],
        ["Volkov", "Hamza"], ["Rahim", "Bilal"], ["Karimov", "Wei"],
        ["Drago", "Zhang"], ["Sokol", "Chen"], ["Petrenko", "Ahmed"]
      ];
      for (const [from, to] of roster) html = html.replaceAll(from, to);
      if (/Accounts unavailable here|Privacy and terms|Vibe coded with Claude Code/i.test(html)) {
        const releaseUi = `<style id="calibrex-release-brand">
          #calibrex-release-mark{position:fixed;z-index:9999;top:12px;right:14px;display:flex;align-items:center;gap:8px;padding:7px 11px;border:1px solid #c99a48;border-radius:9px;background:rgba(10,12,15,.78);color:#f3eee3;font:800 10px/1.2 system-ui,sans-serif;letter-spacing:1.7px;pointer-events:none;backdrop-filter:blur(8px)}
          #calibrex-release-mark .crest{width:24px;height:24px;display:grid;place-items:center;border:1px solid #c99a48;color:#e8bd68;font-size:15px}
          #calibrex-release-mark small{display:block;margin-top:3px;color:#d8b66e;font-size:7px;letter-spacing:1.1px}
          #calibrex-release-credit{position:fixed;z-index:9998;left:14px;bottom:10px;color:rgba(232,205,151,.72);font:700 8px/1.2 system-ui,sans-serif;letter-spacing:1.8px;pointer-events:none;text-shadow:0 1px 4px #000}
          @media(max-width:600px){#calibrex-release-mark{top:8px;right:8px;padding:5px 7px}#calibrex-release-credit{left:9px;bottom:8px;font-size:7px}}
        </style>
        <script>
        (() => {
          const removeTemplateUi = () => {
            const body = document.body;
            if (!body) return;
            const accountText = [...body.querySelectorAll('*')].find(el =>
              el.children.length === 0 && /Accounts unavailable here/i.test(el.textContent || '')
            );
            if (accountText) {
              let panel = accountText;
              for (let i = 0; i < 3 && panel.parentElement && panel.parentElement !== body; i++) panel = panel.parentElement;
              panel.remove();
            }
            const footerTexts = ['Fullscreen','Privacy and terms','Source code','Version 5.6.0','Vibe coded with Claude Code by BenDBS'];
            for (const el of [...body.querySelectorAll('a,span,small,div,p')]) {
              const t = (el.textContent || '').trim();
              if (footerTexts.some(s => t === s || t.includes(s)) && el.children.length < 4) {
                const footer = el.closest('footer') || el.parentElement?.parentElement || el.parentElement;
                if (footer && footer !== body) footer.remove();
              }
            }
            if (!document.getElementById('calibrex-release-mark')) {
              const mark = document.createElement('div');
              mark.id = 'calibrex-release-mark';
              mark.innerHTML = '<span class="crest">W</span><span>WARZONE<small>CALIBREX GAME STUDIOS</small></span>';
              body.appendChild(mark);
              const credit = document.createElement('div');
              credit.id = 'calibrex-release-credit';
              credit.textContent = 'DEVELOPED BY CALIBREX GAME STUDIOS';
              body.appendChild(credit);
            }
          };
          if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', removeTemplateUi, {once:true});
          else removeTemplateUi();
          new MutationObserver(removeTemplateUi).observe(document.documentElement, {childList:true,subtree:true});
        })();
        </script>`;
        html = html.replace(/<\/head>/i, releaseUi + "</head>");
      }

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
