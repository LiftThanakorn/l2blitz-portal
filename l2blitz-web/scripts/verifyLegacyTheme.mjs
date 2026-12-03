import { Browser } from '../.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { mkdirSync } from 'node:fs';
const out='.taste-skill/inspect/legacy-theme'; mkdirSync(out,{recursive:true});
const browser=await Browser.launch();
const routes=['/','/#downloads','/info','/farmzones','/raidboss','/events','/rankings?tab=clans','/olympiad','/topup'];
const failures=[];
try {
 await Promise.all([[1440,900],[390,844]].map(async ([width,height])=>{
  const page=await browser.newPage({width,height,dsf:1});
  try{for(const route of routes){
   await page.goto('http://127.0.0.1:4188'+route,{timeoutMs:20000,settleMs:250});
   const result=await page.eval(`(()=>{const main=document.querySelector('#portal-main')||document.querySelector('main')||document.body;const portal=document.querySelector('.fantasy-portal');const els=[...main.querySelectorAll('*')].filter(e=>!e.closest('.legacy-hero,.legacy-card-grid')&&e.getClientRects().length);const old=['rgb(233, 117, 64)','rgb(196, 83, 30)','rgb(225, 238, 232)','rgb(224, 237, 238)','rgb(51, 95, 109)','rgb(34, 51, 61)'];const stale=els.filter(e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor,getComputedStyle(e).borderTopColor].some(c=>old.includes(c))).length;return{path:location.pathname,hash:location.hash,width:innerWidth,scroll:document.documentElement.scrollWidth,title:main.querySelector('h1,h2')?.textContent?.trim(),accent:getComputedStyle(portal).getPropertyValue('--accent').trim(),bg:getComputedStyle(portal).backgroundColor,stale,broken:[...main.querySelectorAll('img')].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src')).slice(0,4),surfaces:[...new Set(els.filter(e=>e.matches('.surface-ink,.surface-white,.surface-stone')).map(e=>getComputedStyle(e).backgroundColor))]}})()`);
   console.log(width,route,JSON.stringify(result));
   if(!result.title||result.scroll>width+2||result.stale||result.broken.length||result.bg!=='rgb(250, 248, 246)')failures.push({width,route,result});
   await page.screenshot({path:out+'/'+(route==='/'?'home':route.replace(/[^a-z0-9]+/gi,'-'))+'-'+width+'.jpg',quality:80});
  }}finally{await page.close();}
 }));
}finally{await browser.close();}
console.log('FAILURES',JSON.stringify(failures));
if(failures.length)process.exitCode=1;
