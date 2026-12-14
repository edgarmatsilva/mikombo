// Mede, no browser, onde ficam as letras e os anéis da palavra (igual ao quadro aprovado)
const {chromium}=require('playwright');
const fs=require('fs');
const FONT=process.argv[2], OUT=process.argv[3];
const ring=(c)=>`<svg class="ring" width="0.612em" height="1em" viewBox="0 0 612 1000" style="vertical-align: -0.2em; margin-right: -0.03em; overflow: visible"><circle cx="306" cy="552" r="199" fill="none" stroke="${c}" stroke-width="126"/></svg>`;
const word=(px,id)=>`<span id="${id}" style="font-family: SG; font-weight: 700; font-size: ${px}px; letter-spacing: -0.03em; line-height: 1; white-space: nowrap">mik${ring('#00f')}mb${ring('#f80')}<i style="display:inline-block;width:0;height:0;vertical-align:baseline" class="bl"></i></span>`;
const icon=(px,id)=>`<svg id="${id}" width="${px}" height="${px}" viewBox="0 0 192 192" style="flex:none"><rect width="192" height="192"/></svg>`;
const html=`<style>@font-face{font-family:SG;src:url(file://${FONT});font-weight:700}body{margin:0}
.row{display:flex;align-items:center;gap:22px;justify-content:center;width:max-content;margin:40px}
.col{display:flex;flex-direction:column;align-items:center;gap:18px;width:max-content;margin:40px}</style>
<div style="margin:40px">${word(1000,'w')}</div>
<div class="row" id="h">${icon(88,'hi')}${word(64,'hw')}</div>
<div class="col" id="s">${icon(112,'si')}${word(52,'sw')}</div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:4000,height:2000}});
fs.writeFileSync('/home/claude/logo-export/m.html',html);await p.goto('file:///home/claude/logo-export/m.html');await p.evaluate(()=>document.fonts.ready);if(!(await p.evaluate(()=>document.fonts.check('700 100px SG'))))throw new Error('fonte não carregou');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{
 const m=(id)=>{const el=document.getElementById(id);const fs=parseFloat(getComputedStyle(el).fontSize);
  const chars=[];const tn=[...el.childNodes].filter(n=>n.nodeType===3);
  for(const t of tn){for(let i=0;i<t.length;i++){const rg=document.createRange();rg.setStart(t,i);rg.setEnd(t,i+1);const q=rg.getBoundingClientRect();chars.push({ch:t.data[i],x:q.left});}}
  const rings=[...el.querySelectorAll('.ring')].map(s=>{const q=s.getBoundingClientRect();return {x:q.left,y:q.top,w:q.width,h:q.height}});
  const bl=el.querySelector('.bl').getBoundingClientRect().bottom;
  return {fs,chars,rings,baseline:bl};};
 const box=(id)=>{const q=document.getElementById(id).getBoundingClientRect();return {x:q.left,y:q.top,w:q.width,h:q.height}};
 return {w:m('w'),h:{word:m('hw'),icon:box('hi')},s:{word:m('sw'),icon:box('si')}};});
fs.writeFileSync(OUT,JSON.stringify(r,null,1));console.log(JSON.stringify(r.w.chars),JSON.stringify(r.w.rings),r.w.baseline);await b.close();})();
