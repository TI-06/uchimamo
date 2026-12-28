import { displayImage } from './market-feed.mjs';

const normalized = value => String(value??'').normalize('NFKC').toUpperCase().replace(/[‐‑－]/g,'-');
export function distinctModel(name) {
  const codes = normalized(name).match(/(?<![A-Z0-9-])[A-Z]{1,10}(?:-[A-Z]{0,6})?\d{3,}[A-Z0-9]*(?:-[A-Z0-9]+)*(?![A-Z0-9-])/g) || [];
  const models = [...new Set(codes.filter(s=>! /^(IP|USB|WIFI|LED\d|SD\d|AC\d+V)/.test(s)))];
  return models.length===1?models[0]:'';
}
export function sameProduct(a,b) {
  const model=distinctModel(a.name);
  if(!model || model!==distinctModel(b.name) || !a.brand || a.brand!==b.brand ||
     a.category!==b.category || !b.shopCode || !a.shopCode || a.shopCode===b.shopCode ||
     a.itemCode===b.itemCode || !b.affiliateUrl || !b.price || !b.imageUrl) return false;
  if([a,b].some(t=>/交換用|専用部品|互換|単品のみ|セット|取付金具|中古|本体なし|対応機種|[2-9]台組/.test(normalized(t.name)))) return false;
  for(const pattern of [/(\d+)\s*灯/,/(\d+)\s*W(?![A-Z])/,/(\d+)\s*台(?!目)/,/(\d+)\s*個入/]){
    const x=normalized(a.name).match(pattern)?.[1],y=normalized(b.name).match(pattern)?.[1];
    if(pattern.source.includes('灯') && x!==y) return false;
    if(x && y && x!==y) return false;
    if((Number(x)>1 || Number(y)>1) && !/灯|W/.test(pattern.source) && x!==y) return false;
  }
  const color = name => normalized(name).match(/ブラック|ホワイト|シルバー|ブラウン|黒色?|白色?|茶色/)?.[0];
  return color(a.name)===color(b.name) || !color(a.name) || !color(b.name);
}

async function probe(src,fetchImage) {
  if(!src?.startsWith('https://thumbnail.image.rakuten.co.jp/')) return null;
  try{
    const r=await fetchImage(src,{signal:AbortSignal.timeout(7000),redirect:'error',headers:{Range:'bytes=0-511'}});
    try {
      if(r.status===404||r.status===410)return false;
      if(!r.ok)return null;
      if(!r.headers.get('content-type')?.startsWith('image/'))return false;
      const reader=r.body.getReader();
      try {
        const {value}=await reader.read();
        if(!value?.length)return false;
        const sig=Buffer.from(value.subarray(0,12)).toString('hex');
        return /^(ffd8ff|89504e47|47494638|52494646.{8}57454250|.{8}66747970)/.test(sig);
      } finally {await reader.cancel()}
    } finally {if(!r.bodyUsed) await r.body?.cancel()}
  }catch{return null}
}
export async function imageState(row,fetchImage=fetch) {
  const src=displayImage(row).imageUrl;
  const large=await probe(src,fetchImage);
  if(large || src===row.imageUrl)return large;
  const original=await probe(row.imageUrl,fetchImage);
  return original || (large===false && original===false ? false : null);
}

// Retain the source pool so a hidden offer can be checked again tomorrow.
export async function resolveOffers(rows,search,check=imageState) {
  const result=[], replacements=[], hidden=[], uncertain=[];
  const used=new Set(rows.map(r=>r.itemCode));
  const states=[];
  for(let i=0;i<rows.length;i+=4) states.push(...await Promise.all(rows.slice(i,i+4).map(r=>check(r))));
  if(rows.length>=10 && !states.includes(true)) throw Error('画像配信元を確認できないため既存カタログを保持します');
  for(const [i,row] of rows.entries()){
    if(states[i]!==false){
      if(states[i]===null) uncertain.push(row.itemCode);
      result.push(row);continue;
    }
    const model=distinctModel(row.name);
    const choices=model?await search(row,model):[];
    let replacement;
    for(const other of choices){
      if(used.has(other.itemCode)||!sameProduct(row,other))continue;
      if(await check(other)===true){replacement=other;break}
    }
    if(replacement){
      used.add(replacement.itemCode);
      result.push(replacement);
      replacements.push({from:row.itemCode,to:replacement.itemCode,model});
    }else hidden.push(row.itemCode);
  }
  return {result,replacements,hidden,uncertain};
}
