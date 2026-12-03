import { Browser } from '../.agents/skills/design-taste-frontend/scripts/lib/cdp.mjs';
import { mkdirSync } from 'node:fs';
const out='.taste-skill/inspect/ascension-v4';
mkdirSync(out,{recursive:true});
const browser=await Browser.launch();
function check(ok,message){if(!ok)throw Error(message);}
try {
 for(const [width,height] of [[1440,900],[390,844]]){
  const page=await browser.newPage({width,height,dsf:1});
  const go=path=>page.goto('http://127.0.0.1:4188'+path,{timeoutMs:20000,settleMs:1700});
  await go('/');
  const home=await page.eval(`({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,sections:['home','info','farmzones','raidboss','events','downloads'].every(id=>!!document.getElementById(id)),hero:document.querySelector('.portal-hero-art')?.naturalWidth,split:!document.getElementById('rankings')&&!document.getElementById('olympiad'),links:document.querySelectorAll('.battle-gateway a').length})`);
  console.log('HOME',JSON.stringify(home));
  check(home.sections&&home.hero&&home.split&&home.links===2&&home.scrollWidth<=width+2,'Home layout');
  check(await page.eval("document.querySelector('.ascension-art').currentSrc.endsWith('/ascension-hero.webp')"),'Generated hero asset');
  await page.screenshot({path:out+'/home-'+width+'.jpg',quality:86});
  await page.eval("document.querySelectorAll('.ascension-feature-tabs button')[1].click()");
  await new Promise(r=>setTimeout(r,400));
  const feature=await page.eval("({selected:document.querySelector('.ascension-feature-tabs button[aria-pressed=true]')?.innerText, image:document.querySelector('.ascension-feature-image img')?.getAttribute('src')})");
  console.log('FEATURE',JSON.stringify(feature));
  check(feature.image?.endsWith('/raid-bosses.webp'),'Interactive feature selection');
  await page.eval("document.querySelector('.ascension-explore').scrollIntoView()");
  await new Promise(r=>setTimeout(r,700));
  await page.screenshot({path:out+'/feature-'+width+'.jpg',quality:86});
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
