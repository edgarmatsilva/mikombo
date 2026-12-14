// Converte os SVG em PNG nos tamanhos exatos, com fundo transparente onde se aplica
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const S=process.argv[2], O=process.argv[3]; fs.mkdirSync(O,{recursive:true});
const jobs=[['mikombo-symbol.svg','icon-192.png',192,192],['mikombo-symbol.svg','icon-512.png',512,512],
['mikombo-symbol-maskable.svg','icon-maskable-192.png',192,192],['mikombo-symbol-maskable.svg','icon-maskable-512.png',512,512],
['mikombo-symbol-mono-white.svg','icon-monochrome-192.png',192,192],['mikombo-symbol-mono-white.svg','icon-monochrome-512.png',512,512],
['mikombo-symbol-maskable.svg','apple-touch-icon.png',180,180],
['mikombo-symbol-small.svg','favicon-16.png',16,16],['mikombo-symbol-small.svg','favicon-32.png',32,32],['mikombo-symbol-plain.svg','favicon-48.png',48,48],
['og-image.svg','og-image.png',1200,630]];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:700}});
for(const [src,out,w,h] of jobs){let s=fs.readFileSync(path.join(S,src),'utf8').replace(/ width="[\d.]+" height="[\d.]+"/,` width="${w}" height="${h}"`);
await p.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block}</style>${s}`);
await p.screenshot({path:path.join(O,out),clip:{x:0,y:0,width:w,height:h},omitBackground:true});}
await b.close();console.log('ok',jobs.length);})();
