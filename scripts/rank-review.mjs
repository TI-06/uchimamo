// Compare complete 28-day periods. Input is aggregated per canonical page.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
export function opportunities(rows, now=Date.now()) {
  const results=[];
  const valid=r=>r && Number.isInteger(r.impressions) && r.impressions>=100 &&
    Number.isInteger(r.clicks) && r.clicks>=0 && r.clicks<=r.impressions &&
    Number.isFinite(r.position) && r.position>=1;
  for(const row of rows) {
    const {page,current:c,previous:p,updatedAt}=row;
    if(!/^https:\/\/uchimamo\.pages\.dev\/(guide|learn)\/[a-z0-9-]+\/$/.test(page) ||
       !valid(c) || !(now-Date.parse(updatedAt)>=28*86400000)) continue;
    const ctr=c.clicks/c.impressions;
    const decline=valid(p) && c.position-p.position>=3 && c.clicks<p.clicks;
    const action=decline?'recover':c.position<=10 && ctr<0.02?'snippet':
      c.position>10 && c.position<=20?'coverage':null;
    if(action) results.push({page,action,impressions:c.impressions,position:c.position,ctr});
  }
  const priority=['recover','snippet','coverage'];
  return results.sort((a,b)=>priority.indexOf(a.action)-priority.indexOf(b.action)||b.impressions-a.impressions);
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(opportunities(JSON.parse(readFileSync(0,'utf8')))));
