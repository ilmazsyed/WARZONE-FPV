// usage: node patch.cjs <translated folder>. Exact replacements; stops if one no longer matches.
const fs=require('fs'),path=require('path'),root=process.argv[2];
const edit=(f,list)=>{const p=path.join(root,f);let s=fs.readFileSync(p,'utf8');for(const[a,b]of list){if(s.split(a).length!==2)throw Error(f+': expected once: '+a);s=s.replace(a,()=>b)}fs.writeFileSync(p,s)};
edit('src/audio.js',[
 // the recorded announcements are in Chinese, so the browser reads the English text instead
 ["  playAnnouncement(file, fallbackText) {\n","  playAnnouncement(file, fallbackText) {\n    return this.speak(fallbackText);\n  }\n\n  playRecorded(file, fallbackText) {\n"],
 ["utter.lang = 'zh-CN'","utter.lang = 'en-GB'"],
 ["/^zh(-|_)?CN/i","/^en(-|_)?GB/i"],["/^zh/i","/^en/i"],["/Chinese|中文|普通话/i","/English/i"],
]);
edit('index.html',[['<link rel="stylesheet" href="css/style.css" />','<link rel="stylesheet" href="css/style.css" />\n  <link rel="stylesheet" href="css/phone.css" />'],
 ['<link rel="icon" type="image/svg+xml" href="favicon.svg" />\n',''],
 ['<script type="module" src="src/main.js"></script>','<script type="module" src="src/phone.js"></script>\n  <script type="module" src="src/main.js"></script>']]);
edit('src/main.js',[['  window.__OHMYGAME_PLAYTEST__ = {\n    snapshot: () => game.snapshot(),\n  };\n','']]);
// models the author may not pass on load only with ?fab in the address and are not part of this copy
