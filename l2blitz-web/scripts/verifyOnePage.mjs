import { Browser } from '../.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { mkdirSync } from 'node:fs';
const out = '.taste-skill/inspect/one-page';
mkdirSync(out,{recursive:true});
const browser=await Browser.launch();
try {
 for (const [width,height] of [[1440,900],[390,844]]) {
  const page=await browser.newPage({width,height,dsf:1});
  await page.goto('http://127.0.0.1:4188/',{timeoutMs:20000,settleMs:1200});
  const result=await page.eval(`({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,sections:['home','info','farmzones','raidboss','events','rankings','olympiad','downloads'].every(id=>!!document.getElementById(id)),hero:document.querySelector('.portal-hero-art')?.naturalWidth,heading:document.querySelector('h1')?.innerText,topupHidden:!document.getElementById('topup')})`);
  await page.screenshot({path:out+'/home-'+width+'.jpg',quality:86});
  console.log(JSON.stringify(result));
  if(!result.sections||!result.hero||result.scrollWidth>width+2||!result.topupHidden)process.exitCode=1;
  await page.goto('http://127.0.0.1:4188/rankings?tab=clans',{timeoutMs:20000,settleMs:1500});
  const route=await page.eval(`({path:location.pathname,hash:location.hash,tab:new URLSearchParams(location.search).get('tab'),selected:document.querySelector('#rankings [role="tab"][aria-selected="true"]')?.innerText})`);
  console.log(JSON.stringify(route));
  if(route.path!=='/'||route.hash!=='#rankings'||route.tab!=='clans'||!route.selected)process.exitCode=1;
  await page.eval(`document.querySelector('#rankings [role="tab"]').click()`);
  const tabs=await page.eval(`({hash:location.hash,tab:new URLSearchParams(location.search).get('tab')})`);
  console.log(JSON.stringify(tabs));
  if(tabs.hash!=='#rankings'||tabs.tab!=='pvp')process.exitCode=1;
  await page.close();
 }
}finally{await browser.close();}
