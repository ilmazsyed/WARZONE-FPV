import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, copyFileSync } from "node:fs";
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

// --- Calibrex release branding (WARZONE by Calibrex) -------------------------
// The game ships as an upstream single-file build; we re-skin it to the Calibrex
// brand at build time so the archive itself stays pristine. Brand assets are
// shipped from public/brand/ (Vite copies them to dist/brand/).
const brandDir = resolve(output, "brand");

// Root favicon fallback → Games.calibrex icon.
const siteIco = join(brandDir, "calibrex-games-favicon.ico");
if (existsSync(siteIco)) copyFileSync(siteIco, resolve(output, "favicon.ico"));

// One installable app for the whole site: it opens on the suite and carries the Games.calibrex icon.
const APP_NAME = "Games.calibrex";
// The link changes whenever the picture does, so phones never reuse an old or failed copy.
const iconUrl = (file) =>
  `/brand/${file}?v=${createHash("sha256").update(readFileSync(join(brandDir, file))).digest("hex").slice(0, 8)}`;
const appIcon = (size, purpose) => ({
  src: iconUrl(`app-icon${purpose === "maskable" ? "-maskable" : ""}-${size}.png`), sizes: `${size}x${size}`, type: "image/png", purpose
});
writeFileSync(resolve(output, "manifest.webmanifest"), JSON.stringify({
  id: "/",
  name: APP_NAME,
  short_name: APP_NAME,
  description: "Browser games from Calibrex: action, racing, sports, adventure, trains and flight, cards and a free-chip casino.",
  start_url: "/",
  scope: "/",
  display: "standalone",
  orientation: "any",
  categories: ["games"],
  background_color: "#060408",
  theme_color: "#060408",
  prefer_related_applications: false,
  icons: [appIcon(192, "any"), appIcon(512, "any"), appIcon(192, "maskable"), appIcon(512, "maskable")]
}, null, 2), "utf8");

// Phones also try fixed addresses, and pages saved or left open earlier still ask for the older ones.
for (const old of ["apple-touch-icon.png", "apple-touch-icon-precomposed.png", "brand/calibrex-games-apple-touch.png", "brand/warzone-apple-touch.png"])
  copyFileSync(join(brandDir, "app-icon-180.png"), resolve(output, old));

const ACTION_PAGES = ["warzone-fpv.html", "ironhold.html", "fire-season.html", "safed-sagar/index.html", "huntersub/index.html", "velocity-isle/index.html", "voltline/index.html", "volt-4wd/index.html", "saltline/index.html", "wave-riders/index.html", "akiyama-line/index.html", "last-rites/index.html", "apex-descent/index.html", "felt-and-brass/index.html", "whisker-valley/index.html", "castle-defense/index.html", "meridian-line/index.html"]
  .map(page => resolve(output, page));
// These have no "turn your phone" screen of their own.
const TURN_PAGES = ["volt-4wd/index.html", "saltline/index.html", "felt-and-brass/index.html", "whisker-valley/index.html", "castle-defense/index.html"].map(page => resolve(output, page));

// Every page saves to a phone's home screen as the same app.
function addAppTags(html, file) {
  if (!/<\/head>/i.test(html)) return html;
  html = html.replace(/<link rel="(?:apple-touch-icon|manifest)"[^>]*>\s*/gi, "");
  html = html.replace(/<meta name="(?:apple-mobile-web-app-title|apple-mobile-web-app-capable|mobile-web-app-capable)"[^>]*>\s*/gi, "");
  let tags =
    '<link rel="manifest" href="/manifest.webmanifest">' +
    '<link rel="apple-touch-icon" sizes="180x180" href="' + iconUrl("app-icon-180.png") + '">' +
    `<meta name="apple-mobile-web-app-title" content="${APP_NAME}">` +
    '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">';
  if (ACTION_PAGES.includes(file)) tags += '<script src="/brand/app.js" defer></script>';
  if (TURN_PAGES.includes(file)) tags += '<script src="/brand/turn.js" defer></script>';
  html = html.replace(/<\/head>/i, tags + "</head>");
  // A policy that starts from 'none' has to allow the manifest by name.
  html = html.replace(/(Content-Security-Policy" content=")([^"]*)(")/i, (match, start, policy, end) =>
    /manifest-src/i.test(policy) ? match : start + "manifest-src 'self'; " + policy + end);
  // Cloudflare serves Google Fonts from this site (/cf-fonts/), so a policy that lists font hosts has to allow the site too.
  return html.replace(/font-src (?=https:)/gi, "font-src 'self' ");
}

// Head / SEO strings that only exist on the game page.
function brandGamePage(html) {
  const frDescription =
    "FPS gratuit dans le navigateur, sur téléphone comme sur ordinateur : en solo contre des bots ou en ligne entre amis, sans rien télécharger.";
  const enDescription =
    "WARZONE by Calibrex — a browser-playable 3D shooter. Take on the Frontline Operations campaign and solo matches against bots. No account, no download.";

  const headReplacements = [
    ['<html lang="fr">', '<html lang="en">'],
    ['<title>WARZONE FPV, FPS gratuit dans le navigateur</title>',
     '<title>WARZONE by Calibrex — Free Browser FPS</title>'],
    ['<meta name="application-name" content="WARZONE FPV">',
     '<meta name="application-name" content="WARZONE by Calibrex">'],
    ['<meta property="og:site_name" content="WARZONE FPV">',
     '<meta property="og:site_name" content="Calibrex Game Studios">'],
    ['<meta property="og:title" content="WARZONE FPV">',
     '<meta property="og:title" content="WARZONE by Calibrex">'],
    ['<meta property="og:image:alt" content="WARZONE FPV">',
     '<meta property="og:image:alt" content="WARZONE by Calibrex">'],
    ['<meta property="og:locale" content="fr_FR">',
     '<meta property="og:locale" content="en_US">'],
    ['<meta property="og:locale:alternate" content="en_US">', ''],
    ['<meta property="og:image:width" content="1200">',
     '<meta property="og:image:width" content="1600">'],
    ['<meta property="og:image:height" content="630">',
     '<meta property="og:image:height" content="900">'],
  ];
  for (const [from, to] of headReplacements) html = html.split(from).join(to);

  // English copy everywhere the French marketing string appears (meta, og, JSON-LD).
  html = html.split(frDescription).join(enDescription);

  // Co-brand the structured-data name.
  html = html.split('"name": "WARZONE FPV"').join('"name": "WARZONE by Calibrex"');
  html = html.split('"Jeu de tir à la première personne"').join('"First-person shooter"');

  // Brand theme colour (also updated in the manifest above).
  html = html.split('content="#0E110D"').join('content="#0a0708"');

  // Share image → WARZONE key art (same host as the existing canonical URL).
  html = html
    .split("https://www.warzone-fpv.onrender.com/icons/apercu.88ec48ac.jpg")
    .join("https://www.warzone-fpv.onrender.com/brand/warzone-keyart.jpg");

  // Drop the upstream owner's Google Search Console verification tag.
  html = html.replace(/<meta name="google-site-verification"[^>]*>\s*/i, "");

  // Replace every favicon link (incl. the inline data: icon) with WARZONE icons.
  html = html.replace(/<link rel="icon"[^>]*>\s*/gi, "");
  const headInject =
    '<link rel="icon" href="/brand/warzone-favicon.ico" sizes="32x32">' +
    '<link rel="icon" type="image/png" sizes="192x192" href="/brand/warzone-icon-192.png">' +
    '<style id="calibrex-release-brand">.logo{background-image:url(\'/brand/warzone-logo.png\')!important;' +
    'background-size:contain!important;background-position:center!important;background-repeat:no-repeat!important;' +
    'aspect-ratio:1400 / 467!important}@media (min-width:620px){.play-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}</style>';
  html = html.replace("</head>", headInject + "</head>");

  return html;
}

// Author/publisher credit → Calibrex (static footer, i18n map, changelog, source link).
function brandCredit(html) {
  html = html
    .split("https://github.com/BenDBSS/WARZONE-Frontline-Source")
    .join("https://github.com/ilmazsyed/WARZONE-FPV");
  html = html.split("Vibe codé avec Claude Code par BenDBS").join("A Calibrex Game Studios production");
  html = html.split("Vibe coded with Claude Code by BenDBS").join("A Calibrex Game Studios production");
  html = html.split("vibe codé avec Claude Code par BenDBS").join("produced by Calibrex Game Studios");
  html = html.split("vibe coded with Claude Code by BenDBS").join("produced by Calibrex Game Studios");
  return html;
}

let changed = 0;
function patchHtml(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) patchHtml(file);
    else if (entry.isFile() && entry.name.endsWith(".html")) {
      let html = readFileSync(file, "utf8");
      const before = html;
      const isGamePage = /(^|[\\/])warzone-fpv\.html$/i.test(file);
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
      // Strip any legacy publisher overlays from gameplay pages: never cover HUD or touch controls.
      html = html.replace(/<div id="studioMark"[\s\S]*?<\/div>\s*/gi, "");
      html = html.replace(/<style id="calibrex-release-brand">[\s\S]*?<\/style>\s*/gi, "");

      // Apply WARZONE-by-Calibrex release branding to the game page.
      if (isGamePage) {
        html = brandGamePage(html);
        html = brandCredit(html);
        // Installing gives the whole suite, so the game no longer asks phones to install it before playing.
        html = html.replace("function pwaGate(start){", "function pwaGate(start){return false;");
        html = html.replace("const pwaCan=()=>", "const pwaCan=()=>false&&");
        // Public rooms open the same page as playing with friends, so the choice is between two.
        const publicCard = /,\['public',_t\('Parties publiques'\),_t\('[^']*'\)\]/;
        if (!publicCard.test(html)) throw new Error("Frontline's Public matches card has moved.");
        html = html.replace(publicCard, "");
        // Vercel analytics does not exist on this host.
        html = html.replace(/<script[^>]*_vercel\/insights[^>]*><\/script>\s*/gi, "");
      }

      html = addAppTags(html, file);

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
console.log("WARZONE by Calibrex release branding applied to " + changed + " HTML file(s).");
