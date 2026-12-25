// usage: node translate.cjs <checkout> <zh.txt> <en.txt> [typescript path]
// Puts en.txt in place of every phrase numbered in zh.txt (same list, same order), in index.html and src/*.js.
const fs=require('fs'),path=require('path');const [,,root,zf,ef,tp]=process.argv;const ts=require(tp||'typescript');
const read=f=>new Map(fs.readFileSync(f,'utf8').split('\n').filter(l=>/^\d+\|/.test(l)).map(l=>{const i=l.indexOf('|');return[+l.slice(0,i),l.slice(i+1).replace(/\\n/g,'\n')]}));
const zh=read(zf),en=read(ef),D=new Map();for(const[i,z]of zh){if(!en.has(i))throw Error('no English for '+i);const a=(z.match(/\{\d+\}/g)||[]).sort().join(),b=(en.get(i).match(/\{\d+\}/g)||[]).sort().join();if(a!==b)throw Error('values differ: '+i);D.set(z,en.get(i))}
const C=/[\u3400-\u9fff]/;let missed=0;
const one=u=>{const t=u.trim();if(!C.test(t))return u;if(!D.has(t)){console.log('missing',t);missed++;return u}const a=u.indexOf(t),pre=u.slice(0,a),post=u.slice(a+t.length);return pre+D.get(t)+post};
const tr=t=>t.split(/(<[^>]*>)/).map(p=>p[0]==='<'?p.replace(/="([^"]*)"/g,(m,v)=>C.test(v)?'="'+one(v)+'"':m):one(p)).join('');
const punct=s=>s.replace(/，/g,', ').replace(/。/g,'.').replace(/：/g,': ').replace(/、/g,', ').replace(/（/g,'(').replace(/）/g,')').replace(/　/g,' ').replace(/！/g,'!').replace(/？/g,'?').replace(/；/g,'; ').replace(/[「」]/g,'"');
{const f=path.join(root,'index.html');let s=fs.readFileSync(f,'utf8').replace(/<!--[\s\S]*?-->/g,'');fs.writeFileSync(f,punct(tr(s)).replace('lang="zh-CN"','lang="en"').replace(/<\/kbd>(\w)/g,'</kbd> $1').replace(/([\w,.])<kbd>/g,'$1 <kbd>').replace(/(<\/kbd>) ?\/ ?(<kbd>)/g,'$1 / $2'))}
for(const n of fs.readdirSync(path.join(root,'src'))){if(!n.endsWith('.js'))continue;const f=path.join(root,'src',n),s=fs.readFileSync(f,'utf8'),sf=ts.createSourceFile(f,s,99,true);
 const esc=(t,q)=>t.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(new RegExp(q==='`'?'`|\\$\\{':q,'g'),m=>'\\'+m);
 const gen=(node)=>{ // source of node with translations applied
  const edits=[];(function v(x){
   if(ts.isStringLiteral(x)||ts.isNoSubstitutionTemplateLiteral(x)){if(/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/.test(x.text)){const q=s[x.getStart(sf)];edits.push([x.getStart(sf),x.end,q+esc(punct(tr(x.text)),q)+q])}return}
   if(ts.isTemplateExpression(x)){const j=x.head.text+x.templateSpans.map((p,i)=>'{'+i+'}'+p.literal.text).join('');
    if(/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/.test(j)){const parts=punct(tr(j)).split(/\{(\d+)\}/);let o='`';parts.forEach((p,i)=>{o+=i%2?'${'+gen(x.templateSpans[+p].expression)+'}':esc(p,'`')});edits.push([x.getStart(sf),x.end,o+'`']);return}}
   ts.forEachChild(x,v)})(node);
  edits.sort((a,b)=>a[0]-b[0]);let o='',p=node===sf?0:node.getStart(sf);for(const[a,b,t]of edits){o+=s.slice(p,a)+t;p=b}return o+s.slice(p,node.end)};
 fs.writeFileSync(f,gen(sf)+s.slice(sf.end))}
if(missed)process.exit(1);
