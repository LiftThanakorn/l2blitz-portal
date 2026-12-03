import { Browser } from '../.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { mkdirSync } from 'node:fs';
const out='.taste-skill/inspect/legacy-v5'; mkdirSync(out,{recursive:true});
const browser=await Browser.launch();
function check(ok,message){if(!ok)throw Error(message);}
try {
 for(const [width,height] of [[1440,900],[390,844]]){
  const page=await browser.newPage({width,height,dsf:1});
  const go=path=>page.goto('http://127.0.0.1:4188'+path,{timeoutMs:20000,settleMs:1000});
  await go('/');
  const home=await page.eval(`(()=>{const hero=document.querySelector('.legacy-character'),title=document.querySelector('.legacy-wordmark');return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,sections:['home','downloads'].every(id=>!!document.getElementById(id))&&['info','farmzones','raidboss','events','topup'].every(id=>!document.getElementById(id)),clean:!document.querySelector('.legacy-banner,.legacy-gift,#server-launch-heading,.portal-section-marker'),downloadNext:document.getElementById('home')?.nextElementSibling?.id==='downloads',hero:hero?.naturalWidth,src:hero?.currentSrc,logo:document.querySelector('.legacy-brand-logo')?.naturalWidth,static:getComputedStyle(hero).animationName==='none',layered:Number(getComputedStyle(hero).zIndex)>Number(getComputedStyle(title).zIndex),split:!document.getElementById('rankings')&&!document.getElementById('olympiad'),cards:document.querySelectorAll('.legacy-feature-card').length}})()`);
  console.log('HOME',JSON.stringify(home));
  check(home.sections&&home.clean&&home.downloadNext&&home.hero&&home.logo&&home.static&&home.layered&&home.src.endsWith('/legacy-character.webp')&&home.split&&home.cards===6&&home.scrollWidth<=width+2,'Home layout');
  await page.screenshot({path:out+'/home-'+width+'.jpg',quality:86});
  await page.eval("document.querySelector('.legacy-card-grid').scrollIntoView({block:'start'})");
  await new Promise(r=>setTimeout(r,600));await page.screenshot({path:out+'/cards-'+width+'.jpg',quality:86});
  for(const id of ['info','farmzones','raidboss','events']) {
   await go('/#'+id);
   const detail=await page.eval(`({path:location.pathname,section:!!document.getElementById('${id}'),split:!document.getElementById('home')&&!document.getElementById('downloads')})`);
   console.log('DETAIL',JSON.stringify(detail));check(detail.path==='/'+id&&detail.section&&detail.split,'Detail route '+id);
  }
  await go('/rankings?tab=clans');
  const rank=await page.eval(`({path:location.pathname,tab:new URLSearchParams(location.search).get('tab'),selected:document.querySelector('#rankings [role="tab"][aria-selected="true"]')?.innerText,split:!document.getElementById('home')})`);
  console.log('RANK',JSON.stringify(rank));check(rank.path==='/rankings'&&rank.tab==='clans'&&rank.selected&&rank.split,'Ranking route');
  await page.eval(`document.querySelector('#rankings [role="tab"]').click()`);
  const tab=await page.eval(`new URLSearchParams(location.search).get('tab')`);check(tab==='pvp','Ranking tab');
  await go('/?view=heroes#olympiad');
  const oly=await page.eval(`({path:location.pathname,view:new URLSearchParams(location.search).get('view'),split:!document.getElementById('home')&&!!document.getElementById('olympiad')})`);
  console.log('OLY',JSON.stringify(oly));check(oly.path==='/olympiad'&&oly.view==='heroes'&&oly.split,'Olympiad legacy route');
  await page.close();
 }
}finally{await browser.close();}
